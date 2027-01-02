var trafficSignal = function(timer) {
    const dp = new Array(1001).fill("");

    dp[0] = "Green";
    dp[1] = "Invalid";
    dp[30] = "Orange";
    dp[31] = "Red";
    dp[91] = "Invalid";

    for (let c = 1; c <= timer; c++) {
        if (dp[c] !== "") continue;
        // Groundbreaking transition
        dp[c] = dp[c - 1];
    }
    return dp[timer];
};