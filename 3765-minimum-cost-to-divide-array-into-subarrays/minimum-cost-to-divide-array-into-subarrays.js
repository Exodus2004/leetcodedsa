/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    const prefN = new Array(n + 1).fill(0);
    const prefC = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        prefN[i + 1] = prefN[i] + nums[i];
        prefC[i + 1] = prefC[i] + cost[i];
    }

    const totalC = prefC[n];
    const dqM = new Array(n + 1);
    const dqB = new Array(n + 1);
    let head = 0, tail = 0;
    dqM[tail] = 0;
    dqB[tail] = 0;
    tail++;

    const isRedundant = (m1, b1, m2, b2, m3, b3) => {
        const lhs = BigInt(b2 - b1) * BigInt(m2 - m3);
        const rhs = BigInt(b3 - b2) * BigInt(m1 - m2);
        return lhs >= rhs;
    };

    let dp = 0;
    for (let r = 1; r <= n; r++) {
        const x = prefN[r] + k;
        while (tail - head >= 2 && dqM[head] * x + dqB[head] >= dqM[head + 1] * x + dqB[head + 1]) {
            head++;
        }
        dp = prefN[r] * prefC[r] + k * totalC + dqM[head] * x + dqB[head];

        const candM = -prefC[r];
        const candB = dp;
        while (tail - head >= 2 && isRedundant(
            dqM[tail - 2], dqB[tail - 2],
            dqM[tail - 1], dqB[tail - 1],
            candM, candB
        )) {
            tail--;
        }
        dqM[tail] = candM;
        dqB[tail] = candB;
        tail++;
    }
    return dp;
};