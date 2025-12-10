import { Ice, canister, task, Ids, PICReplica } from "@ice.ts/runner";

export default Ice(async () => {
  return {
    network: "local",
    // users: {
    //   alice: await Ids.fromDfx("alice"), // Helper utility to get a dfx user by name
    //   bob: await Ids.fromPem("your-private-key.pem"), // Helper utility to create a user from a pem string
    // },
    // roles: {
    //   deployer: "alice", // sets user "alice" as the deployer, which is used to deploy the canisters
    // },
    //
    // replica: new PICReplica({ // You can also set the replica here, but its completely optional. By default Pocket IC is used.
    //   host: "https://0.0.0.0",
    //   port: 80,
    //   // picConfig: {}, // pic.js config goes here
    // }),
  };
});

export const rust_backend = canister
  .rust({
    src: "canisters/rust_backend/cargo.toml",
    candid: "canisters/rust_backend/rust_backend.did",
  })
  .make();

export const motoko_backend = canister
  .motoko({
    src: "canisters/motoko_backend/main.mo",
  })
  .deps({
    rust_backend,
  })
  /*
   * Examples of how to use installArgs and upgradeArgs:
   */
  // .installArgs(async ({ ctx, deps }) => {
  //   const { rust_backend } = deps;
  //   // // You can access these easily:
  //   // rust_backend.canisterId
  //   // rust_backend.actor
  //   return [];
  // })
  // .upgradeArgs(async ({ ctx, deps }) => {
  //   return [];
  // })
  .make();

// try from the command line:
// npx ice run my_task
// os use the vscode extension to run it right from the editor
export const my_task = task()
  .deps({
    motoko_backend,
  })
  .run(async ({ deps, args }) => {
    const motoko_backend = deps.motoko_backend;
    console.log(await motoko_backend.actor.greet());
  })
  .make();
