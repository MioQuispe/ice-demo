persistent actor {
  var name : Text = "ICP";
  public query func greet() : async Text {
    return "Hello " # name # "!" # " This is an ICP canister";
  };
  public func set_name(new_name : Text) : async () {
    name := new_name;
  };
};
