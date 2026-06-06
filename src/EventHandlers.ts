import { USDC } from "generated";

USDC.Transfer.handler(async ({ event, context }) => {
  const transfer = {
    id: event.transaction.hash + "-" + event.logIndex.toString(),
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
    blockNumber: event.block.number,
    transactionHash: event.transaction.hash,
  };
  context.Transfer.set(transfer);
});
