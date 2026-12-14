import { Redis } from "@upstash/redis";

export type WhatsAppGroup = { name: string; url: string };

type RotationOptions = {
  campaignKey: string;
  groups: readonly WhatsAppGroup[];
  clicksPerGroup: number;
  initialGroupIndex?: number;
};

type RotationScriptResult = [number, number, number, number];

function getRedis() {
  const url =
    process.env.KV_REST_API_URL ??
    process.env.UPSTASH_REDIS_REST_URL ??
    process.env.UPSTASH_REDIS_REST_KV_REST_API_URL;
  const token =
    process.env.KV_REST_API_TOKEN ??
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN;

  if (!url || !token) throw new Error("Upstash Redis is not configured.");
  return new Redis({ url, token });
}

/**
 * Shared, campaign-scoped WhatsApp rotation. Each campaign has independent
 * Redis keys, so a click in one landing can never advance another campaign.
 */
export async function recordRotatingWhatsAppClick({
  campaignKey,
  groups,
  clicksPerGroup,
  initialGroupIndex = 0,
}: RotationOptions) {
  if (!groups.length) throw new Error("At least one WhatsApp group is required.");

  const environment = process.env.VERCEL_ENV ?? "local";
  const prefix = `${campaignKey}:whatsapp-rotation:${environment}`;
  const redis = getRedis();
  const script = redis.createScript<RotationScriptResult>(`
    local activeGroup = tonumber(redis.call("GET", KEYS[1]))
    if not activeGroup then
      activeGroup = tonumber(ARGV[3])
      redis.call("SET", KEYS[1], activeGroup)
    end

    local cycleCount = redis.call("INCR", KEYS[2] .. activeGroup)
    redis.call("INCR", KEYS[3] .. activeGroup)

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
    [`${prefix}:active-group`, `${prefix}:cycle-count:`, `${prefix}:group-total:`],
    [String(groups.length), String(clicksPerGroup), String(initialGroupIndex)],
  );

  return {
    group: groups[groupIndex],
    groupIndex,
    clickCount,
    nextGroupIndex,
    rotated: rotated === 1,
  };
}
