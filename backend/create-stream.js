// create-stream.js
import 'dotenv/config';
import Moralis from 'moralis';
import { Streams } from '@moralisweb3/streams';
import { EvmChain } from '@moralisweb3/common-evm-utils';

async function main() {
  const {
    MORALIS_API_KEY,
    WEBHOOK_URL,
    TARGET_ADDRESS,
    STREAMS_SECRET
  } = process.env;

  if (!MORALIS_API_KEY || !WEBHOOK_URL || !TARGET_ADDRESS || !STREAMS_SECRET) {
    throw new Error('Missing env vars: MORALIS_API_KEY, WEBHOOK_URL, TARGET_ADDRESS, STREAMS_SECRET');
  }

  await Moralis.start({ apiKey: MORALIS_API_KEY });
  console.log("Moralis started");

  const streams = new Streams({ apiKey: MORALIS_API_KEY });
  console.log("Streams created");
  // 1) Create the stream
//   const stream = await streams.add({
//     chains: [EvmChain.BSC],        // or "0x38"
//     description: 'Incoming BNB to my wallet',
//     tag: 'bnb-incoming',
//     webhookUrl: WEBHOOK_URL,
//     allAddresses: false,
//     // include native BNB and internal (contract) value transfers
//     includeNativeTxs: true,
//     includeInternalTxs: true,
//     // Optional: include logs if you also want token transfers
//     // includeContractLogs: true
//     // Important: Set STREAMS_SECRET in Dashboard to match .env STREAMS_SECRET
//   });

//   const streamId = stream.toJSON().id;
//   console.log('✅ Stream created:', streamId);

  // 2) Attach your address to the stream
  await streams.addAddress({
    id: "2cefa0ca-0c4f-49fe-98f9-ed377e3ca9ba",
    address: [TARGET_ADDRESS]
  });

  console.log(`✅ Address ${TARGET_ADDRESS} added to stream ${"2cefa0ca-0c4f-49fe-98f9-ed377e3ca9ba"}`);
  console.log('Done.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
