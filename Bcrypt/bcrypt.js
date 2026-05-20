import bcrypt from "bcrypt";

async function hashPassword(string) {
  const hashedPassword = await bcrypt.hash(string, 12);
  return hashedPassword;
}

const password = await hashPassword("123456");
console.log(password);

console.log(
  await bcrypt.compare(
    "password",
    "$2b$12$GQWif1ywsP9JpVR3.4FpAOy/VNdC9jndTv/TxDSWQ7XANnE9AB1oC",
  ),
);
