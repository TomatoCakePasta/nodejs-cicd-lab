import test from "node:test";
import assert from "node:assert";

import { BankAccount } from "../src/BankAccount.js";

test('hello', (t) => {
    assert.strictEqual(1, 1);
});

test("1000円入金できる", () => {
    const account = new BankAccount();

    account.deposit(1000);

    assert.strictEqual(account.getBalance(), 1000);
});