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


struct Quote { std::uint32_t px, size; };
using U64 = std::uint64_t;
U64 by_record(const std::vector<Quote>& rows) {
    U64 total=0;
    for(const auto& x: rows) total+=U64(x.px)*x.size;
    return total;
}
std::optional<U64> by_column(const std::vector<std::uint32_t>& p,
                             const std::vector<std::uint32_t>& q) {
    if (p.size()!=q.size()) return std::nullopt;
    U64 total=0;
    // TODO: accumulate p[i] * q[i]. Promote before multiplication and return total.
    // After parity holds, time both layouts over repeated warm and cold trials.
    return std::nullopt;
}
int main() {
    std::vector<Quote> a;
    std::vector<std::uint32_t> p,q;
    for (unsigned i=0;i<100000;++i) {
        a.push_back({100000+i%100, 50000+i%16});
        p.push_back(a.back().px); q.push_back(a.back().size);
    }
    const auto t0=std::chrono::steady_clock::now();
    auto x=by_column(p,q);
    auto ns=std::chrono::duration_cast<std::chrono::nanoseconds>(
        std::chrono::steady_clock::now()-t0).count();
    if(!x) return pending();
    std::cout<<"column checksum "<<*x<<", single batch ns "<<ns<<'\n';
    return result(*x==by_record(a) && !by_column(p,{}).has_value());
}
