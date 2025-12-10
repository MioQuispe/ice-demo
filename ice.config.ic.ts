import { Ice, ICReplica, PICReplica, canister, Ids } from "@ice.ts/runner";
import { CyclesLedger } from "@ice.ts/canisters";
import iceConfig, { motoko_backend, rust_backend } from "./ice.config";

export default Ice(async (env) => {
  // lets import our local config
  const config = await iceConfig(env);
  return {
    ...config, // and merge it
    network: "ic",
    replica: new ICReplica({
      host: "https://icp-api.io",
      port: 80,
    }), // but we set the replica as the mainnet replica
  };
});

// We just export the canisters we already defined
// Choose what you want to deploy to mainnet.
export { motoko_backend, rust_backend };

////////////////
// Coming soon! zero-setup pic.js tests. just add asserts to tasks,
// or use an existing test-runner like vitest.
////////////////
// export const test = task()
//   .deps({
//     motoko_backend,
//   })
//   .run(async ({ ctx, deps }) => {
//     const pic = replica.pic;
//     await pic?.advanceTime(1000);
//     await pic?.tick();
//     assert(
//       (await deps.motoko_backend.actor.greet()) ===
//         "Hello ICP! This is an ICP canister"
//     );
//   })
//   .make();
