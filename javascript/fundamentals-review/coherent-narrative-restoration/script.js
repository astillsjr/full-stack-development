const shuffledFragments = [
  { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];

function compactFragments(fragments) {
  const compact = [];
  
  for (const fragment of fragments) {
    if (fragment) {
      compact.push(fragment);
    } else {
      console.log(`[COMPACTED] Missing or undefined fragment found`);
    }
  }

  return compact;
}

const compactedShuffledFragments = compactFragments(shuffledFragments);

function sortFragments(fragments) {
  const sortedFragments = [...fragments];

  for (let i = 0; i < sortedFragments.length; i++) {
    const fragment = sortedFragments[i];
    let j = i - 1;

    while (j >= 0 && sortedFragments[j].id > fragment.id) {
      sortedFragments[j + 1] = sortedFragments[j];
      j--;
    }

    sortedFragments[j + 1] = fragment;
  }

  return sortedFragments;
}

const sortedFragments = sortFragments(compactedShuffledFragments);

function dedupeFragments(fragments) {
  const firstOccurrences = [fragments[0]];

  for (let i = 1; i < fragments.length; i++) {
    if (fragments[i].id !== firstOccurrences[firstOccurrences.length - 1].id) {
      firstOccurrences.push(fragments[i]);
    } else {
      console.log(`[DEDUPED] Duplicate fragment for id ${i}`);
    }
  }

  return firstOccurrences;
}

const dedupedFragments = dedupeFragments(sortedFragments);

function fillMissingFragments(fragments) {
  const lowestId = fragments[0].id;
  const highestId = fragments[fragments.length - 1].id;
  
  const filledFragments = [];

  let nextExistingFragment = 0;
  for (let i = lowestId; i <= highestId; i++) {
    if (fragments[nextExistingFragment].id === i) {
      filledFragments.push(fragments[nextExistingFragment]);
      nextExistingFragment++;
    } else {
      filledFragments.push({ id: i, text: "[...]" });
      console.log(`[FILLED] Missing fragment for id ${i}`);
    }
  }

  return filledFragments;
}

const filledFragments = fillMissingFragments(dedupedFragments);

function assembleStory(fragments) {
  let story = [];

  for (const fragment of fragments) {
    story.push(fragment.text);
  }

  return story.join("\n");
}

console.log(assembleStory(filledFragments));