import * as readline from 'readline';

const ACTIONS: Record<string, string> = {
  balance: 'Query Stellar/Soroban account XLM & token balances',
  transfer: 'Build and sign a payment/transfer transaction',
  swap: 'Simulate a DEX swap via Soroban router',
  status: 'Check recent transaction status on Horizon/RPC',
};

function printHelp(): void {
  console.log('\nSoroban AgentKit — Interactive CLI Demo');
  console.log('Available commands:');
  for (const [cmd, desc] of Object.entries(ACTIONS)) {
    console.log(`  ${cmd.padEnd(10)} - ${desc}`);
  }
  console.log('  help       - Show this help menu');
  console.log('  exit       - Quit the demo\n');
}

function main(): void {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'agentkit> ',
  });

  printHelp();
  rl.prompt();

  rl.on('line', (line: string) => {
    const cmd = line.trim().toLowerCase();
    if (cmd === 'exit' || cmd === 'quit') {
      rl.close();
      return;
    }
    if (cmd === 'help' || cmd === '') {
      printHelp();
    } else if (ACTIONS[cmd]) {
      console.log(`[demo] Executing action '${cmd}': ${ACTIONS[cmd]}`);
    } else {
      console.log(`Unknown command '${cmd}'. Type 'help' for available actions.`);
    }
    rl.prompt();
  });

  rl.on('close', () => {
    console.log('Exiting Soroban AgentKit CLI demo.');
    process.exit(0);
  });
}

main();
