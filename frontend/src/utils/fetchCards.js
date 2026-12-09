const MAX_BATCH_SIZE = 75;

export async function fetchCards(identifiers) {
  const uniqueIds = getUniqueIdentifiers(identifiers);
  const batches = prepareCardBatches(uniqueIds);
  const cardObjects = { found: [], not_found: [] };
  const promises = batches.map((batch) => fetchCardBatch(batch));

  await Promise.all(promises).then((results) => {
    results.forEach((result) => {
      cardObjects.found.push(...result.data);
      cardObjects.not_found.push(...result.not_found);
    });
  });

  // console.log(cardObjects);
  return cardObjects;
}

// NOTE: This current implementation assumes that the identifiers parameter is an array
// of Scryfall card ids or card names
/**
 * Returns an array of identifiers without any duplicates
 *
 * @param {string[]} identifiers - An array of Scryfall ids, or an array of names
 * @returns {string[]} An array of unique identifiers
 */
function getUniqueIdentifiers(identifiers) {
  return [...new Set(identifiers)];
}

// 151 card identifiers
// indices 0..74 -> batch 1
// indices 75..149 -> batch 2
// index 150 -> batch 3
function prepareCardBatches(identifiers) {
  const batchCount = Math.ceil(identifiers.length / MAX_BATCH_SIZE);
  const batches = [];
  for (let i = 0; i < batchCount; i++) {
    const start = MAX_BATCH_SIZE * i;
    const end = start + MAX_BATCH_SIZE;
    batches.push(identifiers.slice(MAX_BATCH_SIZE * i, end));
  }

  return batches;
}

// NOTE: only up to 75 identifiers can be requested at a time
// TODO: implement pagination for collections bigger than 75
// TODO: implement response handling (e.g. not found items)
async function fetchCardBatch(identifiers) {
  const myHeaders = new Headers();
  myHeaders.append("User-Agent", "MTG Collection Manager");
  myHeaders.append("Content-Type", "application/json");

  const raw = JSON.stringify({
    identifiers: identifiers,
    pretty: true,
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow",
  };

  const result = await fetch(
    "https://api.scryfall.com/cards/collection",
    requestOptions,
  )
    .then((response) => response.text())
    .then((result) => JSON.parse(result));

  // console.log("result: ", Object.keys(result));
  return { data: result.data, not_found: result.not_found };
}
