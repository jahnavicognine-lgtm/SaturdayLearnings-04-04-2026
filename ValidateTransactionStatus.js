function validateTransactionStatus(transactions) {
  let successCount = 0;
  let failCount = 0;
  let pendingCount = 0;
 
  for (let i = 0; i < transactions.length; i++) {
    let status = transactions[i];
 
    if (status === "Success") {
      successCount++;
    } else if (status === "Fail") {
      failCount++;
    } else if (status === "Pending") {
      pendingCount++;
    }
  }
 
  console.log("Success Count: " + successCount);
  console.log("Fail Count: " + failCount);
  console.log("Pending Count: " + pendingCount);
}
 
validateTransactionStatus([
  "Success",
  "Fail",
  "Success",
  "Pending",
  "Fail",
  "Success"
]);