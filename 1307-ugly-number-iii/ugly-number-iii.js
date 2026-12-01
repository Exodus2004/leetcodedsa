const { floor } = Math;

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a / gcd(a, b) * b;

const nthUglyNumber = (n, a, b, c) => {
    const ab = lcm(a, b), bc = lcm(b, c);
    const ac = lcm(a, c), abc = lcm(ab, c);

    const freq = x => floor(x / a) + floor(x / b) + floor(x / c)
                      - floor(x / ab) - floor(x / bc) - floor(x / ac)
                      + floor(x / abc);

    let lo = 1, hi = 2000000000;

    while (lo < hi) {
        const mid = lo + floor((hi - lo) / 2);
        if (freq(mid) < n) lo = mid + 1;
        else hi = mid;
    }

    return lo;
};