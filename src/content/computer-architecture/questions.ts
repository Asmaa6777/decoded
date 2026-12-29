/* Question bank for this course. Ids are permanent: review history is keyed by them.
   Format and rules: docs/exams.md. */

import type { Question } from "@/lib/questions";

export const questions: Question[] = [
  {
    id: "computer-architecture/final-quiz/q1",
    quiz: "final-quiz",
    lesson: "architecture-and-organization",
    section: "structure-and-function",
    prompt: "Which of these belongs to a computer's architecture, not its organization?",
    options: [
      { id: "a", text: "The cache size" },
      { id: "b", text: "The instruction set" },
      { id: "c", text: "The clock speed" },
      { id: "d", text: "The memory chip type" },
    ],
    correctOptionId: "b",
    explanation:
      "The instruction set is visible directly to the programmer and compiler as the hardware contract. Cache size (A), clock speed (C), and memory chip technology (D) are organizational choices that can change between chip models without breaking compiled binaries.",
  },
  {
    id: "computer-architecture/final-quiz/q2",
    quiz: "final-quiz",
    lesson: "measuring-performance",
    section: "working-out-weighted-cpi",
    prompt: "A program's instructions are 50% ALU at 1 cycle, 30% load/store at 3 cycles and 20% branch at 2 cycles. What is the CPI?",
    options: [
      { id: "a", text: "1.8" },
      { id: "b", text: "2.0" },
      { id: "c", text: "2.2" },
      { id: "d", text: "6.0" },
    ],
    correctOptionId: "a",
    explanation:
      "The weighted CPI is 0.5(1) + 0.3(3) + 0.2(2) = 0.5 + 0.9 + 0.4 = 1.8. 2.0 (B) is the unweighted average (1 + 3 + 2) / 3, which ignores instruction frequencies. 2.2 (C) swaps the weights for branches and load/stores, and 6.0 (D) adds the raw cycle counts.",
  },
  {
    id: "computer-architecture/final-quiz/q3",
    quiz: "final-quiz",
    lesson: "measuring-performance",
    section: "mips-and-mflops-pitfalls",
    prompt: "A 500 MHz machine has a CPI of 2. What is its MIPS rating?",
    options: [
      { id: "a", text: "1000" },
      { id: "b", text: "500" },
      { id: "c", text: "250" },
      { id: "d", text: "125" },
    ],
    correctOptionId: "c",
    explanation:
      "MIPS = clockHz / (CPI × 10⁶) = 500 × 10⁶ / (2 × 10⁶) = 250. 1000 (A) multiplies clock rate by CPI instead of dividing, 500 (B) assumes a CPI of 1, and 125 (D) divides by 2 twice.",
  },
  {
    id: "computer-architecture/final-quiz/q4",
    quiz: "final-quiz",
    lesson: "risc-and-cisc",
    section: "core-principles-of-risc",
    prompt: "Which trait is typical of a RISC instruction set?",
    options: [
      { id: "a", text: "Variable-length instructions" },
      { id: "b", text: "Many complex addressing modes" },
      { id: "c", text: "A microprogrammed control unit" },
      { id: "d", text: "Only LOAD and STORE touch memory" },
    ],
    correctOptionId: "d",
    explanation:
      "Load-store memory access is central to RISC: arithmetic instructions read and write registers only. Variable-length instructions (A), rich addressing modes (B), and microprogrammed control units (C) are typical of CISC designs.",
  },
  {
    id: "computer-architecture/final-quiz/q5",
    quiz: "final-quiz",
    lesson: "control-unit",
    section: "microprogrammed-control",
    prompt: "What is the main advantage of a microprogrammed control unit over a hardwired one?",
    options: [
      { id: "a", text: "It runs at a higher clock rate" },
      { id: "b", text: "It updates via ROM without rewiring gates" },
      { id: "c", text: "It eliminates control memory storage" },
      { id: "d", text: "It decodes instructions without a clock" },
    ],
    correctOptionId: "b",
    explanation:
      "Microprogrammed control stores signals as words in control memory, so fixing bugs or supporting complex instructions only requires changing ROM contents rather than redesigning gates. Hardwired control is faster (ruling out A). Microcode requires control memory (ruling out C), and both designs are clocked (ruling out D).",
  },
  {
    id: "computer-architecture/final-quiz/q6",
    quiz: "final-quiz",
    lesson: "cache-mapping",
    section: "anatomy-of-an-address-offset-index-and-tag",
    prompt: "A direct-mapped cache has 256 blocks of 16 bytes, with 32-bit addresses. How many tag bits are there?",
    options: [
      { id: "a", text: "20" },
      { id: "b", text: "24" },
      { id: "c", text: "28" },
      { id: "d", text: "16" },
    ],
    correctOptionId: "a",
    explanation:
      "With 16-byte blocks, the offset is log₂(16) = 4 bits. With 256 direct-mapped blocks, the index is log₂(256) = 8 bits. The remaining bits form the tag: 32 - 8 - 4 = 20 bits. 24 (B) forgets the index field, 28 (C) subtracts only the offset, and 16 (D) subtracts 12 twice or guesses half the address width.",
  },
  {
    id: "computer-architecture/final-quiz/q7",
    quiz: "final-quiz",
    lesson: "cache-mapping",
    section: "three-ways-to-map",
    prompt: "A program alternates between two blocks and keeps missing, even though the cache has empty lines. Which change helps most?",
    options: [
      { id: "a", text: "Switching the write policy to write-through" },
      { id: "b", text: "Replacing LRU eviction with FIFO eviction" },
      { id: "c", text: "Increasing the cache's set associativity" },
      { id: "d", text: "Lowering the CPU core clock frequency" },
    ],
    correctOptionId: "c",
    explanation:
      "When two active blocks map to the same set in a direct-mapped cache, they evict each other in a conflict miss even when other lines sit empty. Increasing associativity gives each set multiple ways so both blocks stay resident together. Switching to write-through (A) changes memory writes rather than conflict misses, changing FIFO vs LRU (B) does nothing with only one slot per set, and lowering clock speed (D) does not alter cache hits.",
  },
  {
    id: "computer-architecture/final-quiz/q8",
    quiz: "final-quiz",
    lesson: "cache-policies",
    section: "what-happens-on-a-write",
    prompt: "In a write-back cache, what does a dirty bit record?",
    options: [
      { id: "a", text: "A parity error was detected in the line" },
      { id: "b", text: "The line is next in line for LRU eviction" },
      { id: "c", text: "The line holds valid data loaded from RAM" },
      { id: "d", text: "The line was modified and differs from RAM" },
    ],
    correctOptionId: "d",
    explanation:
      "A write-back cache updates only the cache line on a write and sets its dirty bit to 1, marking that main memory still holds the older value and must be updated on eviction. Parity or ECC bits track errors (ruling out A), replacement bits track eviction order (ruling out B), and the valid bit tracks whether a line holds live data (ruling out C).",
  },
  {
    id: "computer-architecture/final-quiz/q9",
    quiz: "final-quiz",
    lesson: "virtual-memory",
    section: "pages-frames-and-address-decomposition",
    prompt: "With 4 KB pages, what are the page number and offset of virtual address 9000?",
    options: [
      { id: "a", text: "Page 1, offset 5000" },
      { id: "b", text: "Page 2, offset 808" },
      { id: "c", text: "Page 2, offset 1000" },
      { id: "d", text: "Page 9, offset 0" },
    ],
    correctOptionId: "b",
    explanation:
      "A 4 KB page holds 4,096 bytes (2¹²). The virtual page number is floor(9000 / 4096) = 2, and the offset is 9000 mod 4096 = 9000 - 8192 = 808 bytes. Page 1, offset 5000 (A) assumes 4,000-byte decimal pages, Page 2, offset 1000 (C) subtracts 8,000 instead of 8,192, and Page 9, offset 0 (D) treats the leading digit as the page number.",
  },
  {
    id: "computer-architecture/final-quiz/q10",
    quiz: "final-quiz",
    lesson: "io-methods",
    section: "3-direct-memory-access-dma",
    prompt: "Which I/O method lets the CPU transfer a large block with one interrupt at completion?",
    options: [
      { id: "a", text: "Programmed polling" },
      { id: "b", text: "Interrupt-driven I/O" },
      { id: "c", text: "Direct memory access (DMA)" },
      { id: "d", text: "Asynchronous handshaking" },
    ],
    correctOptionId: "c",
    explanation:
      "With DMA, the CPU writes the starting address and byte count to the DMA controller, which moves the whole block between the device and RAM and fires one interrupt when done. Programmed polling (A) keeps the CPU checking a status bit in a loop, interrupt-driven I/O (B) interrupts once per byte or word, and handshaking (D) is a bus timing protocol rather than a block-transfer controller.",
  },
  {
    id: "computer-architecture/final-quiz/q11",
    quiz: "final-quiz",
    lesson: "pipelining",
    section: "how-much-faster",
    prompt: "A 5-stage pipeline runs 20 instructions with no hazards. How many clock cycles does it take?",
    options: [
      { id: "a", text: "20" },
      { id: "b", text: "25" },
      { id: "c", text: "100" },
      { id: "d", text: "24" },
    ],
    correctOptionId: "d",
    explanation:
      "For k pipeline stages and n instructions, execution takes k + n - 1 = 5 + 20 - 1 = 24 cycles: 5 cycles to fill the pipeline for the first instruction, then 19 more cycles for the rest. 20 (A) omits the 4-cycle fill overhead, 25 (B) adds k + n without subtracting 1, and 100 (C) is unpipelined execution (20 × 5).",
  },
  {
    id: "computer-architecture/final-quiz/q12",
    quiz: "final-quiz",
    lesson: "pipeline-hazards",
    section: "2-data-forwarding-bypassing",
    prompt: "Which statement accurately describes what data forwarding resolves?",
    options: [
      { id: "a", text: "ALU-to-ALU hazards, but load-use still stalls 1 cycle" },
      { id: "b", text: "Every data hazard, including immediate load-use" },
      { id: "c", text: "Control hazards from conditional branch targets" },
      { id: "d", text: "Structural hazards on a single unified cache port" },
    ],
    correctOptionId: "a",
    explanation:
      "Forwarding bypasses ALU results straight from EX/MEM to the next instruction's ALU inputs, removing stalls between arithmetic instructions. However, a load reads memory during MEM, too late for the next instruction entering EX, so a load-use hazard still needs one stall cycle (ruling out B). Forwarding does not resolve branch targets (C) or memory port contention (D).",
  },
  {
    id: "computer-architecture/final-quiz/q13",
    quiz: "final-quiz",
    lesson: "buses-and-arbitration",
    section: "1-daisy-chaining-serial-grant",
    prompt: "In centralized daisy-chain bus arbitration, which device gets the highest priority?",
    options: [
      { id: "a", text: "The device with the highest clock frequency" },
      { id: "b", text: "The device physically closest to the bus arbiter" },
      { id: "c", text: "The device with the lowest interrupt vector ID" },
      { id: "d", text: "The device physically farthest from the bus arbiter" },
    ],
    correctOptionId: "b",
    explanation:
      "The bus arbiter sends a single Bus Grant signal through the chain in physical order. The device closest to the arbiter sees the signal first and blocks it from passing downstream if it wants the bus. Clock rate (A) and interrupt vectors (C) do not control daisy-chain priority, and the farthest device (D) has the lowest priority.",
  },
  {
    id: "computer-architecture/final-quiz/q14",
    quiz: "final-quiz",
    lesson: "buses-and-arbitration",
    section: "split-transaction-protocols",
    prompt: "What is the primary benefit of a split-transaction bus over a circuit-switched bus?",
    options: [
      { id: "a", text: "It removes the need for address lines on the bus" },
      { id: "b", text: "It doubles the internal clock rate of DRAM chips" },
      { id: "c", text: "Other masters can use the bus during memory latency" },
      { id: "d", text: "It eliminates all cache coherence traffic between cores" },
    ],
    correctOptionId: "c",
    explanation:
      "A split-transaction bus separates a memory request from its reply, freeing the bus while slow DRAM fetches data so other masters can issue requests. Address lines are still needed (ruling out A), DRAM internal timing is unchanged (ruling out B), and cores still need snooping or directory coherence (ruling out D).",
  },
  {
    id: "computer-architecture/final-quiz/q15",
    quiz: "final-quiz",
    lesson: "parallel-processing",
    section: "the-limit-amdahls-law",
    prompt: "If 10% of a program must run sequentially, what is the theoretical upper bound on speedup according to Amdahl's law on 1,000 cores?",
    options: [
      { id: "a", text: "100×" },
      { id: "b", text: "1,000×" },
      { id: "c", text: "90×" },
      { id: "d", text: "10×" },
    ],
    correctOptionId: "d",
    explanation:
      "By Amdahl's law, speedup = 1 / ((1 - p) + p/N). With serial fraction 1 - p = 0.10, even with infinitely many cores speedup cannot exceed 1 / 0.10 = 10× (with 1,000 cores it is 9.91×). 100× (A) mistakes 10% for 1%, 1,000× (B) assumes zero serial work, and 90× (C) confuses the parallel percentage (90%) with the speedup bound.",
  },
  {
    id: "computer-architecture/final-quiz/q16",
    quiz: "final-quiz",
    lesson: "parallel-processing",
    section: "the-cache-coherence-problem-and-the-mesi-protocol",
    prompt: "In the MESI cache coherence protocol, what happens when a core writes to a block it holds in state Shared (S)?",
    options: [
      { id: "a", text: "It broadcasts Invalidate and moves to Modified (M)" },
      { id: "b", text: "It flushes its entire cache and moves to Invalid (I)" },
      { id: "c", text: "It moves silently to Exclusive (E) with no bus traffic" },
      { id: "d", text: "It stalls until all other cores hit a software barrier" },
    ],
    correctOptionId: "a",
    explanation:
      "Because other caches may hold copies of a Shared block, the writing core broadcasts an Invalidate transaction so peer caches mark their copies Invalid (I), then takes ownership in Modified (M). Flushing the cache (B) is unnecessary, a silent transition to Exclusive (C) would leave stale copies elsewhere, and hardware coherence operates automatically without waiting on software barriers (D).",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q1",
    quiz: "hardware-datapath-quiz",
    lesson: "demystifying-circuit-schematics",
    section: "marks-on-wires-and-pins",
    prompt: "In a digital schematic, what does a small circle (inversion bubble) on an input pin mean?",
    options: [
      { id: "a", text: "The pin requires a higher supply voltage than others" },
      { id: "b", text: "The pin is active-low and triggers when pulled to 0" },
      { id: "c", text: "The pin accepts an analog clock reference signal" },
      { id: "d", text: "The wire crosses another line without touching it" },
    ],
    correctOptionId: "b",
    explanation:
      "A bubble means inverted. On an input it marks an active-low pin, which rests at 1 and activates when pulled to 0. It does not change voltage limits (A), mark an analog clock (C), or mark crossing wires (D), which are drawn as plain intersecting lines without a junction dot.",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q2",
    quiz: "hardware-datapath-quiz",
    lesson: "sequential-logic-and-latches",
    section: "the-sr-latch",
    prompt: "Why is S = 1 and R = 1 forbidden on an SR latch built from NOR gates?",
    options: [
      { id: "a", text: "It short-circuits the power supply straight to ground" },
      { id: "b", text: "It freezes both Q and Q' at 1 until the clock falls" },
      { id: "c", text: "It converts the latch into a combinational multiplexer" },
      { id: "d", text: "Both outputs drop to 0 and releasing races unpredictably" },
    ],
    correctOptionId: "d",
    explanation:
      "With S = R = 1, both NOR gates output 0, breaking the rule that Q and Q' are opposites. If both inputs drop back to 0 together, whichever gate switches faster wins the race, making the stored bit unpredictable. Nothing shorts to ground (A), Q and Q' go to 0 rather than 1 on a NOR latch (B), and the feedback loop remains a sequential latch rather than a multiplexer (C).",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q3",
    quiz: "hardware-datapath-quiz",
    lesson: "registers-and-shift-registers",
    section: "shift-registers",
    prompt: "A 4-bit SISO shift register starts cleared at 0000. Bits 1, 0, 1, 1 arrive in sequence, entering at Q3 and shifting right. What is the 4-bit state after the 4th clock tick?",
    options: [
      { id: "a", text: "0000" },
      { id: "b", text: "1111" },
      { id: "c", text: "1101" },
      { id: "d", text: "0101" },
    ],
    correctOptionId: "c",
    explanation:
      "Each clock shifts earlier bits one step right: clock 1 stores 1000, clock 2 stores 0100, clock 3 stores 1010, and clock 4 shifts 1 into Q3 to leave Q3=1, Q2=1, Q1=0, Q0=1 (1101). 0000 (A) ignores all inputs, 1111 (B) ignores the 0 bit, and 0101 (D) reverses the shift order or drops the last bit.",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q4",
    quiz: "hardware-datapath-quiz",
    lesson: "ripple-and-synchronous-counters",
    section: "the-settling-problem",
    prompt: "A 4-bit binary ripple counter has a flip-flop propagation delay of 12 ns per stage. What is the settling time when rolling from 7 (0111) to 8 (1000)?",
    options: [
      { id: "a", text: "48 ns" },
      { id: "b", text: "12 ns" },
      { id: "c", text: "24 ns" },
      { id: "d", text: "96 ns" },
    ],
    correctOptionId: "a",
    explanation:
      "Rolling from 0111 to 1000 toggles all four bits in sequence, so all four flip-flop delays add up: 4 × 12 ns = 48 ns. 12 ns (B) is one stage's delay (like a synchronous counter), 24 ns (C) counts only two stages, and 96 ns (D) doubles the 4-stage total.",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q5",
    quiz: "hardware-datapath-quiz",
    lesson: "ripple-and-synchronous-counters",
    section: "synchronous-counters",
    prompt: "In a 3-bit synchronous binary counter using T flip-flops, what is the input equation for the most significant toggle input T2?",
    options: [
      { id: "a", text: "T2 = 1" },
      { id: "b", text: "T2 = A1 · A0" },
      { id: "c", text: "T2 = A0" },
      { id: "d", text: "T2 = A1 + A0" },
    ],
    correctOptionId: "b",
    explanation:
      "Bit A2 toggles only when both lower bits A1 and A0 equal 1 (transitions 011 to 100 and 111 to 000), giving T2 = A1 · A0. T2 = 1 (A) is the rule for bit A0, T2 = A0 (C) is the rule for bit A1, and A1 + A0 (D) would toggle A2 whenever either lower bit is 1.",
  },
  {
    id: "computer-architecture/hardware-datapath-quiz/q6",
    quiz: "hardware-datapath-quiz",
    lesson: "ripple-and-synchronous-counters",
    section: "the-program-counter",
    prompt: "How does the CPU's Program Counter (PC) jump to a non-sequential branch target?",
    options: [
      { id: "a", text: "It clears to zero and increments up to the target" },
      { id: "b", text: "It shifts the target address in one bit per clock" },
      { id: "c", text: "It sets LOAD so the target loads on one clock edge" },
      { id: "d", text: "It reverses its clock polarity to count backward" },
    ],
    correctOptionId: "c",
    explanation:
      "The PC is a synchronous counter with parallel load inputs. For a jump, the control unit places the target address on those inputs and asserts LOAD, latching the address on the next clock edge. Counting up from zero (A), shifting bits serially (B), or counting backward (D) would take many cycles instead of one.",
  },
  {
    id: "computer-architecture/eras-and-the-von-neumann-model/von-neumann-bottleneck",
    lesson: "eras-and-the-von-neumann-model",
    section: "the-von-neumann-architecture",
    prompt: "What causes the von Neumann bottleneck in a stored-program computer?",
    options: [
      { id: "a", text: "Instruction decoders cannot handle 8-bit bytes" },
      { id: "b", text: "Code and data share one memory bus to the CPU" },
      { id: "c", text: "Permanent storage drives lose files on power-off" },
      { id: "d", text: "ALUs require multiple seconds per integer addition" },
    ],
    correctOptionId: "b",
    explanation:
      "Because instructions and data live in the same working storage and share one bus, the CPU cannot fetch an instruction and transfer data over that bus at the same instant. Instruction decoding (A), non-volatile drives (C), and ALU math speed (D) are not the shared-bus bottleneck.",
  },
  {
    id: "computer-architecture/eras-and-the-von-neumann-model/four-eras-protection",
    lesson: "eras-and-the-von-neumann-model",
    section: "the-four-eras-of-computing",
    prompt: "Which computing era introduced hardware protection rings and early virtual memory so multiple users could share one central mainframe safely?",
    options: [
      { id: "a", text: "The Batch Era" },
      { id: "b", text: "The Desktop Era" },
      { id: "c", text: "The Time-Sharing Era" },
      { id: "d", text: "The Network Era" },
    ],
    correctOptionId: "c",
    explanation:
      "In the Time-Sharing Era (1961 to 1976), dozens of interactive terminal users ran programs on one mainframe at the same time, requiring hardware protection rings and virtual memory to isolate users. The Batch Era (A) queued jobs one after another, the Desktop Era (B) gave each person a single PC, and the Network Era (D) linked clusters and datacenters.",
  },
  {
    id: "computer-architecture/eras-and-the-von-neumann-model/machine-loop-order",
    lesson: "eras-and-the-von-neumann-model",
    section: "the-machine-loop",
    prompt: "In the von Neumann machine loop, what happens right after the control unit fetches an instruction word from working storage?",
    options: [
      { id: "a", text: "Logic decoders turn opcode bits into control signals" },
      { id: "b", text: "The ALU writes the final result out to permanent storage" },
      { id: "c", text: "The program counter clears to zero for the next task" },
      { id: "d", text: "The output unit prints the instruction's binary opcode" },
    ],
    correctOptionId: "a",
    explanation:
      "After Instruction Fetch reads the instruction word, Instruction Decode uses decoders to convert the opcode bits into control signals before reading operands and executing. Writing to permanent storage (B), clearing the PC (C), or printing opcodes (D) are not the decode step.",
  },
  {
    id: "computer-architecture/architecture-and-organization/backward-compatibility",
    lesson: "architecture-and-organization",
    section: "the-architecture-boundary",
    prompt: "Why does a binary compiled for an older x86 processor still run on a new x86 chip with a completely redesigned pipeline?",
    options: [
      { id: "a", text: "Both chips use the exact same clock frequency and L2 cache size" },
      { id: "b", text: "Operating systems automatically rewrite old binaries at boot" },
      { id: "c", text: "Both chips preserve the same baseline instruction set architecture" },
      { id: "d", text: "Pipeline depth is exposed directly inside every machine instruction" },
    ],
    correctOptionId: "c",
    explanation:
      "Backward compatibility holds because the instruction set architecture (the contract seen by software) stays stable while internal organization (pipeline depth, cache sizes, clock rates) changes across chip generations. Clock speed and cache size (A) change per model, OS boot rewriting (B) is not how x86 compatibility works, and pipeline depth (D) is an organizational detail hidden from binaries.",
  },
  {
    id: "computer-architecture/architecture-and-organization/four-functions",
    lesson: "architecture-and-organization",
    section: "structure-and-function",
    prompt: "Which component of a computer is responsible for carrying out arithmetic and bitwise operations?",
    options: [
      { id: "a", text: "The system interconnection bus" },
      { id: "b", text: "The arithmetic logic unit (ALU)" },
      { id: "c", text: "Main working memory (RAM)" },
      { id: "d", text: "The permanent storage controller" },
    ],
    correctOptionId: "b",
    explanation:
      "Inside the CPU, the ALU performs data processing (arithmetic and bitwise logic). The system bus (A) moves data, main memory (C) holds active code and data, and permanent storage (D) handles long-term I/O storage.",
  },
  {
    id: "computer-architecture/architecture-and-organization/control-unit-parts",
    lesson: "architecture-and-organization",
    section: "zooming-in-computer-cpu-control-unit",
    prompt: "Inside the control unit circle, what is the role of the sequencing logic?",
    options: [
      { id: "a", text: "Storing user files when machine power is turned off" },
      { id: "b", text: "Moving operands between RAM and external printers" },
      { id: "c", text: "Performing 64-bit floating-point multiplication" },
      { id: "d", text: "Stepping the control unit through each instruction's phases" },
    ],
    correctOptionId: "d",
    explanation:
      "Sequencing logic steps the control unit through the phases of each instruction cycle in order. Permanent file storage (A) belongs to drives, external movement (B) belongs to I/O, and arithmetic (C) belongs to the ALU.",
  },
  {
    id: "computer-architecture/demystifying-circuit-schematics/negative-and-demorgan",
    lesson: "demystifying-circuit-schematics",
    section: "gate-symbols-read-by-their-parts",
    prompt: "An AND gate body with inversion bubbles on both inputs (a negative-AND) has the same truth table as which standard gate?",
    options: [
      { id: "a", text: "NAND" },
      { id: "b", text: "XOR" },
      { id: "c", text: "NOR" },
      { id: "d", text: "OR" },
    ],
    correctOptionId: "c",
    explanation:
      "By De Morgan's theorem, A' · B' = (A + B)', so an AND gate with inverted inputs outputs 1 only when both inputs are 0, which matches a NOR gate. NAND (A) equals negative-OR, XOR (B) outputs 1 when inputs differ, and OR (D) outputs 1 when either input is 1.",
  },
  {
    id: "computer-architecture/demystifying-circuit-schematics/power-pins",
    lesson: "demystifying-circuit-schematics",
    section: "integrated-circuits",
    prompt: "Why are VCC and GND power pins usually omitted from individual logic gate symbols on a schematic?",
    options: [
      { id: "a", text: "Logic gates pass input voltage straight through without power" },
      { id: "b", text: "All gates on an IC share the chip's power rails, listed once" },
      { id: "c", text: "Only clock generators require power and ground connections" },
      { id: "d", text: "CMOS gates draw their operating power from the clock signal" },
    ],
    correctOptionId: "b",
    explanation:
      "Every gate inside a logic IC shares the package's supply and ground pins, so listing power once per chip avoids drawing two extra wires on every gate symbol. Gates do need power to drive outputs (ruling out A, C, and D).",
  },
  {
    id: "computer-architecture/sequential-logic-and-latches/d-latch-vs-d-flip-flop",
    lesson: "sequential-logic-and-latches",
    section: "the-d-flip-flop",
    prompt: "What happens if input D changes while clock C stays steady at 1 in a level-triggered D latch versus a rising-edge D flip-flop?",
    options: [
      { id: "a", text: "Both circuits ignore D until the clock falls back to 0" },
      { id: "b", text: "The D latch copies D immediately; the flip-flop holds its old value" },
      { id: "c", text: "The flip-flop copies D immediately; the D latch holds its old value" },
      { id: "d", text: "Both circuits enter a forbidden race condition whenever D changes" },
    ],
    correctOptionId: "b",
    explanation:
      "A level-triggered D latch is transparent for the entire time C = 1, so Q follows D right away. A rising-edge D flip-flop samples D only at the 0-to-1 transition and ignores changes while C remains steady at 1. Neither is forbidden (ruling out D), and A and C reverse or misstate the transparent behavior.",
  },
  {
    id: "computer-architecture/sequential-logic-and-latches/jk-master-slave",
    lesson: "sequential-logic-and-latches",
    section: "jk-and-t-flip-flops",
    prompt: "Why must a JK storage element with J = K = 1 be edge-triggered rather than level-triggered?",
    options: [
      { id: "a", text: "A level-triggered loop would keep toggling while clock is 1" },
      { id: "b", text: "A level-triggered circuit cannot wire Q back to the input gates" },
      { id: "c", text: "Edge-triggered flip-flops do not require any clock signal" },
      { id: "d", text: "J = K = 1 is forbidden in edge-triggered JK flip-flops" },
    ],
    correctOptionId: "a",
    explanation:
      "With J = K = 1, the output feeds back inverted to the input. In a level-triggered latch, that new output races around the loop and keeps toggling for as long as the clock stays high. Feedback works in latches too (ruling out B), edge-triggered flip-flops still need a clock (ruling out C), and J = K = 1 is the toggle mode (ruling out D).",
  },
  {
    id: "computer-architecture/registers-and-shift-registers/load-multiplexer",
    lesson: "registers-and-shift-registers",
    section: "loading-only-when-asked",
    prompt: "Why do CPU registers put a 2-to-1 multiplexer in front of each D input instead of gating the clock wire with an AND gate?",
    options: [
      { id: "a", text: "Clock gating prevents the register from clearing asynchronously" },
      { id: "b", text: "Multiplexers double the number of bits each flip-flop holds" },
      { id: "c", text: "Gating the clock adds delay (skew) and can pass false glitches" },
      { id: "d", text: "A 2-to-1 multiplexer eliminates the need for a shared clock" },
    ],
    correctOptionId: "c",
    explanation:
      "Putting logic gates on the clock line delays the clock edge relative to other registers (clock skew) and can pass short glitches when LOAD changes while the clock is high. Feeding Q back through a multiplexer keeps the clock clean. Each flip-flop still holds 1 bit (B) and still uses the shared clock (D), and asynchronous clear is separate (A).",
  },
  {
    id: "computer-architecture/registers-and-shift-registers/piso-vs-sipo",
    lesson: "registers-and-shift-registers",
    section: "the-four-kinds",
    prompt: "A serial transmitter needs to load an 8-bit byte in one clock cycle and send it down a single wire one bit per clock. Which shift register fits?",
    options: [
      { id: "a", text: "Serial in, parallel out (SIPO)" },
      { id: "b", text: "Parallel in, parallel out (PIPO)" },
      { id: "c", text: "Serial in, serial out (SISO)" },
      { id: "d", text: "Parallel in, serial out (PISO)" },
    ],
    correctOptionId: "d",
    explanation:
      "Parallel in, serial out (PISO) loads a whole word in parallel on one clock and shifts it out one bit per clock over one wire. SIPO (A) does the opposite for receiving, PIPO (B) never serializes, and SISO (C) only accepts one bit at a time as a delay line.",
  },
  {
    id: "computer-architecture/ripple-and-synchronous-counters/down-counter-wiring",
    lesson: "ripple-and-synchronous-counters",
    section: "clocking-from-q-bar",
    prompt: "What happens if you build a ripple counter using rising-edge T flip-flops (T = 1) clocked directly from each prior stage's Q output?",
    options: [
      { id: "a", text: "It counts upward in standard binary order" },
      { id: "b", text: "It counts downward (000, 111, 110, ...)" },
      { id: "c", text: "It stays frozen at 0000 on every clock pulse" },
      { id: "d", text: "All four bits toggle at the exact same instant" },
    ],
    correctOptionId: "b",
    explanation:
      "Rising-edge flip-flops clocked from Q trigger when the lower bit rises from 0 to 1, which happens on borrow transitions (like 00 -> 11) rather than carry transitions, making a down-counter. Counting up (A) requires falling-edge from Q or rising-edge from Q-bar; it still steps (ruling out C), and ripple stages still cascade sequentially (ruling out D).",
  },
  {
    id: "computer-architecture/ripple-and-synchronous-counters/synchronous-3bit-t1",
    lesson: "ripple-and-synchronous-counters",
    section: "synchronous-counters",
    prompt: "In a 3-bit synchronous binary up-counter (bits A2 A1 A0) built from T flip-flops, which bit toggles on every single clock edge?",
    options: [
      { id: "a", text: "Only A2, with T2 = 1" },
      { id: "b", text: "Only A1, with T1 = 1" },
      { id: "c", text: "Only A0, with T0 = 1" },
      { id: "d", text: "Both A1 and A0, with T1 = T0 = 1" },
    ],
    correctOptionId: "c",
    explanation:
      "In binary counting (000, 001, 010, ...), the least significant bit A0 alternates 0, 1, 0, 1 on every count pulse, so T0 = 1. A1 toggles only when A0 = 1 (T1 = A0), and A2 toggles only when A1 · A0 = 1.",
  },
  {
    id: "computer-architecture/instruction-formats/expanding-opcode",
    lesson: "instruction-formats",
    section: "expanding-opcodes",
    prompt: "A 16-bit instruction format uses 4-bit register fields and reserves 1 of the 16 primary 4-bit opcodes as an escape prefix for 2-register instructions. How many 2-register instructions fit?",
    options: [
      { id: "a", text: "8" },
      { id: "b", text: "16" },
      { id: "c", text: "32" },
      { id: "d", text: "256" },
    ],
    correctOptionId: "b",
    explanation:
      "With 4 bits for the escape prefix and two 4-bit register fields (8 bits), 16 - 4 - 8 = 4 bits remain for the expanded opcode, giving 1 × 2⁴ = 16 patterns. 8 (A) leaves 8 for further expansion, 32 (C) assumes 2 prefixes, and 256 (D) uses 8 opcode bits (which fits zero-operand instructions).",
  },
  {
    id: "computer-architecture/instruction-formats/three-vs-two-address",
    lesson: "instruction-formats",
    section: "how-many-addresses",
    prompt: "Compared to a 3-address instruction set, what extra cost does a 2-address instruction set pay?",
    options: [
      { id: "a", text: "It must overwrite one source operand or copy it first" },
      { id: "b", text: "It cannot hold any operands inside CPU registers" },
      { id: "c", text: "Every instruction requires an implicit accumulator" },
      { id: "d", text: "It always produces wider instructions than 3-address code" },
    ],
    correctOptionId: "a",
    explanation:
      "With only two operand fields, one field serves as both a source and the destination, so preserving the original source value requires an extra MOVE/copy instruction. 2-address ISAs still use registers (ruling out B), 1-address ISAs use an implicit accumulator (ruling out C), and 2-address instructions are narrower per instruction than 3-address ones (ruling out D).",
  },
  {
    id: "computer-architecture/control-unit/horizontal-vs-vertical",
    lesson: "control-unit",
    section: "microprogrammed-control",
    prompt: "How does horizontal microprogramming trade control-store width for execution speed compared to vertical microprogramming?",
    options: [
      { id: "a", text: "Wider words without decoders, enabling parallel signals" },
      { id: "b", text: "Narrower encoded fields that require decoders on every line" },
      { id: "c", text: "Storing microcode in main DRAM instead of control ROM" },
      { id: "d", text: "Replacing the microprogram counter with a ripple counter" },
    ],
    correctOptionId: "a",
    explanation:
      "Horizontal microinstructions dedicate one bit per control signal, making words wide and control memory larger while avoiding decoder delays and allowing many parallel signals per cycle. Vertical microprogramming (B) uses narrow encoded fields with decoders; neither moves control store to main DRAM (C) or uses a ripple counter (D).",
  },
  {
    id: "computer-architecture/main-memory/low-order-interleaving",
    lesson: "main-memory",
    section: "low-order-interleaving",
    prompt: "Why does low-order memory interleaving speed up sequential array reads across 4 DRAM banks?",
    options: [
      { id: "a", text: "Consecutive words sit in different banks that overlap access" },
      { id: "b", text: "All consecutive words sit in Bank 0 so other banks sleep" },
      { id: "c", text: "It eliminates the need for periodic DRAM capacitor refresh" },
      { id: "d", text: "It replaces DRAM capacitors with 6-transistor SRAM latches" },
    ],
    correctOptionId: "a",
    explanation:
      "Low-order interleaving maps consecutive addresses across banks using the low address bits, so reading consecutive words steps across Banks 0, 1, 2, 3 without waiting for Bank 0's recovery time. Putting consecutive words in one bank (B) is high-order interleaving, and interleaving does not remove refresh (C) or turn DRAM into SRAM (D).",
  },
  {
    id: "computer-architecture/main-memory/dram-refresh",
    lesson: "main-memory",
    section: "dynamic-ram-dram",
    prompt: "Why does DRAM require periodic refresh cycles whereas SRAM does not?",
    options: [
      { id: "a", text: "DRAM stores each bit as capacitor charge that leaks away" },
      { id: "b", text: "DRAM uses 6-transistor latches that reset every 64 ms" },
      { id: "c", text: "DRAM has a wider address bus than static memory chips" },
      { id: "d", text: "DRAM loses its contents only when read from an odd bank" },
    ],
    correctOptionId: "a",
    explanation:
      "A DRAM cell uses one transistor and a tiny capacitor whose charge leaks over milliseconds, so the memory controller must periodically read and rewrite rows. 6-transistor latches belong to SRAM (B), bus width does not cause leakage (C), and DRAM cells leak regardless of bank parity (D).",
  },
  {
    id: "computer-architecture/cache-policies/amat-calculation",
    lesson: "cache-policies",
    section: "average-memory-access-time-amat",
    prompt: "An L1 cache has a 1-cycle hit time, a 5% miss rate, and a 40-cycle miss penalty to main memory. What is the Average Memory Access Time (AMAT)?",
    options: [
      { id: "a", text: "2.0 cycles" },
      { id: "b", text: "3.0 cycles" },
      { id: "c", text: "4.0 cycles" },
      { id: "d", text: "41.0 cycles" },
    ],
    correctOptionId: "b",
    explanation:
      "AMAT = Hit Time + (Miss Rate × Miss Penalty) = 1 + (0.05 × 40) = 1 + 2 = 3.0 cycles. 2.0 cycles (A) forgets the 1-cycle hit time, 4.0 cycles (C) miscalculates 0.05 × 40 as 3, and 41.0 cycles (D) assumes a 100% miss rate.",
  },
];
