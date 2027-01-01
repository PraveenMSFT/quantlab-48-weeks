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


// Exactly one writer and one reader. A ring of eight has seven usable entries.
class Ring {
    std::array<unsigned,8> items{};
    std::atomic<unsigned> head{0}, tail{0};
public:
    std::optional<bool> push(unsigned x) {
        auto h=head.load(std::memory_order_relaxed);
        auto next=(h+1)%items.size();
        // TODO: acquire the tail. Reject full without writing. Store payload
        // before publishing next with release semantics. Return false or true.
        return std::nullopt;
    }
    std::optional<unsigned> pop() {
        auto t=tail.load(std::memory_order_relaxed);
        // TODO: acquire head, return nullopt if empty. Read items[t] before
        // releasing the next tail. Never use this queue with multiple producers.
        return std::nullopt;
    }
};
int main() {
    Ring q;
    auto first=q.push(0);
    if(!first) return pending();
    if(!*first) return result(false);
    for(unsigned i=1;i<7;++i) if(!q.push(i).value_or(false)) return result(false);
    if(q.push(7).value_or(true)) return result(false);
    for(unsigned i=0;i<7;++i) if(q.pop()!=i) return result(false);
    if(q.pop()) return result(false);
    for(unsigned i=0;i<1000;++i)
        if(!q.push(i).value_or(false) || q.pop()!=i) return result(false);
    std::cout<<"Single-thread boundary tests only. Add a two-thread stress test.\n";
    return result(true);
}
