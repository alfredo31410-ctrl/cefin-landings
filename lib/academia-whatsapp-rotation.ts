import { Redis } from "@upstash/redis";
import { WHATSAPP_GROUPS } from "@/lib/academia-whatsapp-groups";

const configuredClicksPerGroup = Number(
  process.env.WHATSAPP_CLICKS_PER_GROUP ?? "800",
);

export const WHATSAPP_CLICKS_PER_GROUP =
  Number.isInteger(configuredClicksPerGroup) && configuredClicksPerGroup > 0
    ? configuredClicksPerGroup
    : 800;
const INITIAL_GROUP_INDEX = 2;

// Vercel sets VERCEL_ENV to production, preview, or development. This keeps
// preview/local validation completely isolated from production click counts.
const ROTATION_ENV = process.env.VERCEL_ENV ?? "local";
const KEY_PREFIX = `academia-contabilidad:whatsapp-rotation:${ROTATION_ENV}`;
const ACTIVE_GROUP_KEY = `${KEY_PREFIX}:active-group`;
const CYCLE_COUNT_PREFIX = `${KEY_PREFIX}:cycle-count:`;
const GROUP_TOTAL_PREFIX = `${KEY_PREFIX}:group-total:`;
const TOTAL_CLICKS_KEY = `${KEY_PREFIX}:total-clicks`;

function getRedis() {
  const url =
    process.env.KV_REST_API_URL ??
    process.env.UPSTASH_REDIS_REST_URL ??
    process.env.UPSTASH_REDIS_REST_KV_REST_API_URL;
  const token =
    process.env.KV_REST_API_TOKEN ??
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis is not configured.");
  }

  return new Redis({ url, token });
}

type RotationScriptResult = [number, number, number, number];

export async function recordWhatsAppClick() {
  const redis = getRedis();
  const script = redis.createScript<RotationScriptResult>(`
    local activeGroup = tonumber(redis.call("GET", KEYS[1]))
    if not activeGroup then
      activeGroup = tonumber(ARGV[3])
      redis.call("SET", KEYS[1], activeGroup)
    end

    local cycleCount = redis.call("INCR", KEYS[2] .. activeGroup)
    redis.call("INCR", KEYS[3] .. activeGroup)
    redis.call("INCR", KEYS[4])

    local nextGroup = activeGroup
    local rotated = 0
    if cycleCount >= tonumber(ARGV[2]) then
      nextGroup = (activeGroup + 1) % tonumber(ARGV[1])
      redis.call("SET", KEYS[1], nextGroup)
      redis.call("SET", KEYS[2] .. nextGroup, 0)
      rotated = 1
    end

    return { activeGroup, cycleCount, nextGroup, rotated }
  `);

  const [groupIndex, clickCount, nextGroupIndex, rotated] = await script.eval(
    [ACTIVE_GROUP_KEY, CYCLE_COUNT_PREFIX, GROUP_TOTAL_PREFIX, TOTAL_CLICKS_KEY],
    [
      String(WHATSAPP_GROUPS.length),
      String(WHATSAPP_CLICKS_PER_GROUP),
      String(INITIAL_GROUP_INDEX),
    ],
  );

  return {
    group: WHATSAPP_GROUPS[groupIndex],
    groupIndex,
    clickCount,
    nextGroupIndex,
    rotated: rotated === 1,
  };
}

