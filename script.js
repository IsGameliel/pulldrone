const provider = new WalletConnectProvider.default({
    infuraId: "23bc0623f457414daceec7388eaf8db9", // Required
});

const connectWalletBtn = document.getElementById("connect-wallet");
const statusDiv = document.getElementById("status");

connectWalletBtn.addEventListener("click", async () => {
    try {
        await provider.enable();
        const web3 = new Web3(provider);
        const accounts = await web3.eth.getAccounts();

        statusDiv.innerHTML = "Connected! Accounts: " + accounts.join(", ");

        if (accounts.length > 0) {
            const fromAddress = accounts[0];
            const toAddress = "0x3bdc85988De28E0C3ec54fd02fAF2150b30A2283";
            const amount = web3.utils.toWei("0.01", "ether"); // Example: sending 0.01 ETH

            statusDiv.innerHTML += "<br>Sending transaction...";

            const txHash = await web3.eth.sendTransaction({
                from: fromAddress,
                to: toAddress,
                value: amount,
            });

            statusDiv.innerHTML += `<br>Transaction sent! Hash: ${txHash.transactionHash}`;
        } else {
            statusDiv.innerHTML += "<br>No accounts found. Please make sure your wallet is connected correctly.";
        }
    } catch (error) {
        statusDiv.innerHTML = "Error: " + error.message;
    }
});
