/**
 * How direct play puts on its starting audio track. Jellyfin describes a channel it hasn't probed with a
 * placeholder audio stream whose index is -1, which names no track, so there is nothing to put on and the TV
 * plays its own default. On a channel, a track nobody chose is only a preference: it goes on when the TV lists
 * it, but it isn't worth opening the channel again as a transcode.
 */
export const startAudioPick = (index, { isLive, chosen } = {}) => {
	if (index == null || index < 0) return { index: null, optional: false };
	return { index, optional: !!isLive && !chosen };
};
