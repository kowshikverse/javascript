function processTask(taskName, callback) {
    console.log(`Starting: ${taskName}`);
    callback();
}

processTask("JavaScript callback", function () {
    console.log("Callback executed successfully.");
});