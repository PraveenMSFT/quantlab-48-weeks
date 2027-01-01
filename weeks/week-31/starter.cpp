// QuantLab • C++17 starter. Use your notebook as an independent reference.
// Complete the TODOs. The executable returns 0 for pending work or a full pass,
// and 1 for a completed implementation that fails a check. Read its output.
#include <array>
#include <atomic>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <limits>
#include <optional>
#include <thread>
#include <vector>

int pending() { std::cout << "PENDING: implement the marked functions.\n"; return 0; }
int result(bool ok) { std::cout << (ok ? "PASS" : "FAIL") << '\n'; return ok ? 0 : 1; }


struct Level { int ticks; std::int64_t remaining; };
// Return true on a successful update, false for invalid input. Leave state
// unchanged on rejection. Reject more than the resting size, zero or negatives.
std::optional<bool> reduce(Level& level, std::int64_t quantity) {
    if (quantity <= 0) return false;
    // TODO: check oversize and subtract exactly once on success.
    return std::nullopt;
}
int main() {
    Level a{101,60};
    auto first = reduce(a,20);
    if (!first) return pending();
    bool ok = *first && a.remaining==40 && !reduce(a,41).value_or(true);
    ok &= a.remaining==40 && !reduce(a,0).value_or(true);
    ok &= reduce(a,40).value_or(false) && a.remaining==0 && a.ticks==101;
    return result(ok);
}
