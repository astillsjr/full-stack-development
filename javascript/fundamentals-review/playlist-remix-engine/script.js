const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128
    }
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124
    }
  ]
];

function flattenPlaylists(playlists) {
  if (!Array.isArray(playlists)) {
    return [];
  }

  const tracks = [];

  for (let i = 0; i < playlists.length; i++) {
    const playlist = playlists[i];

    for (let j = 0; j < playlist.length; j++) {
      const track = playlist[j];
      track.source = [i, j];
      tracks.push(track);
    }
  }

  return tracks;
}

function scoreTracks(tracks) {
  const scoredTracks = [];
  
  for (const track of tracks) {
    track.score = track.votes * 10 - Math.abs(track.bpm - 120);
    scoredTracks.push(track);
  }

  return scoredTracks;
}

function dedupeTracks(tracks) {
  const uniqueTracks = [];
  const trackIds = [];

  for (const track of tracks) {
    if (!trackIds.includes(track.trackId)) {
      uniqueTracks.push(track);
      trackIds.push(track.trackId);
    }
  }

  return uniqueTracks;
}

function enforceArtistQuota(tracks, featureLimit) {
  if (featureLimit <= 0) {
    return [];
  }

  const limitedTracks = [];
  const features = {};

  for (const track of tracks) {
    const artist = track.artist;
    if (artist in features) {
      if (features[artist] < featureLimit) {
        limitedTracks.push(track);
        features[artist] += 1;
      }
    } else {
      limitedTracks.push(track);
      features[artist] = 1;
    }
  }

  return limitedTracks;
}

function buildSchedule(tracks) {
  const schedule = [];

  for (let i = 0; i < tracks.length; i++) {
    schedule.push({ slot: i + 1, trackId: tracks[i].trackId });
  }

  return schedule;
}

function remixPlaylist(playlists, featureLimit) {
  const flatPlaylist = flattenPlaylists(playlists);
  const scoredTracks = scoreTracks(flatPlaylist);
  const dedupedTracks = dedupeTracks(scoredTracks);
  const filteredTracks = enforceArtistQuota(dedupedTracks, featureLimit);

  return buildSchedule(filteredTracks);
}