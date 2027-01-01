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


// Teaching frame only. 4-byte unsigned sequence, 2-byte payload length,
// both big endian, followed by exactly that many bytes.
std::optional<std::uint32_t> decode(const std::vector<std::uint8_t>& frame) {
    if(frame.size()<6) return std::nullopt;
    std::size_t length=(std::size_t(frame[4])<<8)|frame[5];
    // TODO: compare actual and declared lengths, then decode the first four
    // bytes in network order using unsigned shifts. No raw pointer casts.
    return std::nullopt;
}
int main() {
    const std::vector<std::uint8_t> good{0,0,1,2,0,2,65,66};
    auto seq=decode(good);
    if(!seq) return pending();
    return result(*seq==258 && !decode({1}) && !decode({1,2,3,4,0,9,5})
        && decode({255,255,255,255,0,0})==std::numeric_limits<std::uint32_t>::max());
}
