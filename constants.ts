import { Question } from './types';

// The timer duration in seconds for each individual question.
// A 10-question quiz with 60 seconds per question will last 10 minutes.
export const QUIZ_DURATION_SECONDS = 60; 

// The number of questions to randomly select from the bank for each quiz attempt.
// You can change this number for different exams (e.g., 15 for a 15-minute quiz).
export const NUMBER_OF_QUESTIONS_TO_SELECT = 10;

/**
 * A comprehensive, high-standard question bank of 80 questions derived from the
 * "Challenges in Operating a Brownfield Container Terminal" case study and its
 * underlying theoretical concepts.
 */
export const QUESTION_BANK: Question[] = [
  // --- Category: Strategic Analysis & Problem Framing ---
  {
    question: "The case describes the terminal as 'brownfield'. What is the most significant strategic implication of this classification for implementing operational changes?",
    options: ["It implies newer equipment is already installed.", "It suggests that physical space and existing infrastructure are major constraints.", "It means the terminal has no existing customer base.", "It guarantees strong support from the local community for any expansion."],
    answer: "It suggests that physical space and existing infrastructure are major constraints.",
    explanation: "A 'brownfield' site is one that has been previously developed. This means any new changes must work within the confines of existing layouts, buildings, and equipment foundations, making space and legacy systems primary constraints, unlike a 'greenfield' (undeveloped) site.",
  },
  {
    question: "The case study's central conflict arises from a mismatch between the terminal's fixed capacity and what variable factor?",
    options: ["The number of shipping lines calling at the port.", "The non-uniform, concentrated arrival patterns of export trucks.", "The number of customs officers available.", "The storage capacity for coastal import boxes."],
    answer: "The non-uniform, concentrated arrival patterns of export trucks.",
    explanation: "The core problem is that truck arrivals are not smooth and evenly distributed; they are 'bunched up' or concentrated in specific time windows, overwhelming the terminal's fixed processing capacity during those peak times.",
  },
  {
    question: "Which core operational inefficiency is the primary *cause* of most other issues, such as long TTT and eRTG congestion?",
    options: ["The high number of unproductive moves for coastal boxes.", "The terminal's single berth design.", "The lack of a system to manage and smooth out truck arrivals (a TAS).", "The physical location of the Customs office at the Exit Gate."],
    answer: "The lack of a system to manage and smooth out truck arrivals (a TAS).",
    explanation: "The uncontrolled and bunched arrival of trucks (the input) creates the queue and congestion at the gates, which then cascades into yard congestion and delays for internal terminal equipment like eRTGs.",
  },
  {
    question: "The problem of 70% of export trucks arriving between 4 PM and 3 AM is best described as an issue of:",
    options: ["System variance and demand volatility.", "Insufficient gate capacity.", "Poor driver discipline.", "Inadequate eRTG performance."],
    answer: "System variance and demand volatility.",
    explanation: "This pattern represents high variance in the arrival rate (demand). The system struggles because demand is not stable and predictable but is instead volatile and concentrated, exceeding capacity during peaks.",
  },
  {
    question: "Considering the terminal operates at nearly full capacity, what is the most significant risk associated with the observed gate congestion?",
    options: ["It may lead to minor fuel wastage for trucks.", "It could cause cascading delays, leading to vessel 'window slippage' and loss of service reliability.", "It slightly increases the DWELL time for import containers.", "It requires more frequent road maintenance outside the terminal."],
    answer: "It could cause cascading delays, leading to vessel 'window slippage' and loss of service reliability.",
    explanation: "Gate congestion slows down the delivery of export containers to the yard, which can delay vessel loading. If a vessel misses its scheduled departure 'window', it disrupts the entire shipping line schedule, severely impacting the terminal's reputation and reliability.",
  },
  {
    question: "The influence of local community groups on operational timings highlights a classic tension between commercial efficiency and what other factor?",
    options: ["National security.", "Social and community stakeholder interests.", "Technological advancement.", "Environmental regulations."],
    answer: "Social and community stakeholder interests.",
    explanation: "The terminal's desire to operate 24/7 for maximum commercial efficiency is constrained by the community's interest in reducing noise and traffic during nighttime hours, a common conflict for industrial operations near residential areas.",
  },
  {
    question: "Why would simply increasing the number of gate lanes likely be an insufficient solution to the terminal's core problem?",
    options: ["It would be too expensive to build.", "It doesn't address the bunched arrival times, only the final processing point.", "The local community would oppose it.", "There is not enough physical space for more lanes."],
    answer: "It doesn't address the bunched arrival times, only the final processing point.",
    explanation: "Adding more servers (gates) helps process a queue faster, but it doesn't solve the root cause: the uncontrolled, volatile arrival rate. The queue would still form, just at a larger gate complex. The solution lies in smoothing the arrivals.",
  },
  {
    question: "The case presents a situation where multiple stakeholders (truckers, CFS operators) acting in their own immediate interest create system-wide inefficiency. Which game theory concept best models this scenario?",
    options: ["Zero-Sum Game", "Tit-for-Tat Strategy", "Tragedy of the Commons", "Cooperative Game Theory"],
    answer: "Tragedy of the Commons",
    explanation: "The 'Tragedy of the Commons' occurs when individuals, acting independently in their own rational self-interest, deplete or spoil a shared resource (in this case, the terminal's capacity), even when it is not in anyone's long-term interest for this to happen.",
  },
  {
    question: "From a queueing theory perspective, what is the primary goal of implementing a Vessel-Dependent Time Window (VDTW) system?",
    options: ["To increase the service rate (μ) at the gates.", "To manage and smooth the arrival rate (λ) of trucks.", "To decrease the number of servers (gates).", "To eliminate the queue entirely."],
    answer: "To manage and smooth the arrival rate (λ) of trucks.",
    explanation: "A VDTW or TAS (Truck Appointment System) is a demand-shaping tool. Its purpose is to control when trucks arrive (the arrival rate, λ) to better match the terminal's service rate (μ), thus reducing variance and preventing queue formation.",
  },
  {
    question: "The presentation shows a scenario where arrival rate (λ=60) exceeds service rate (μ=30), leading to an unstable queue. Which proposed solution MOST directly aims to bring λ closer to μ?",
    options: ["Using 'nudges' like SMS alerts.", "Implementing a TAS with appointment quotas.", "Requesting better BAT NO displays on trucks.", "Reducing unproductive moves for coastal boxes."],
    answer: "Implementing a TAS with appointment quotas.",
    explanation: "A TAS with quotas directly caps the arrival rate (λ). By setting a quota of, for example, 30 trucks per hour, it forces the arrival rate to match the service rate, preventing the queue from growing infinitely.",
  },
  {
    question: "The Prisoner's Dilemma matrix for fuel savings illustrates that the optimal outcome (both parties save) is only achievable through:",
    options: ["Independent, rational self-interest.", "Government regulation and penalties.", "Cooperation and trust between the Terminal and Trucker/CFS.", "A tit-for-tat strategy of constant defection."],
    answer: "Cooperation and trust between the Terminal and Trucker/CFS.",
    explanation: "In the classic Prisoner's Dilemma, the dominant strategy for each individual is to defect. The mutually beneficial outcome (cooperation) can only be reached if players can trust each other and coordinate their actions, breaking the cycle of self-interest.",
  },
  {
    question: "The 'El Farol Problem' analogy is used to describe the challenge of truckers deciding when to arrive. A VDTW system acts as what in this analogy?",
    options: ["A way to increase the bar's capacity.", "A coordination mechanism that provides information to prevent overcrowding.", "A bouncer that randomly denies entry.", "A cover charge to discourage attendance."],
    answer: "A coordination mechanism that provides information to prevent overcrowding.",
    explanation: "The El Farol Bar problem highlights the inefficiency of uncoordinated decisions. A VDTW provides the coordination, like a reservation system for the bar, telling people when to come to ensure the bar is never too crowded.",
  },
  {
    question: "A 'Tit-for-Tat' strategy is proposed to foster cooperation. If the Terminal (Player A) implements a TAS and a CFS Operator (Player B) ignores their appointment, what is the 'Tit-for-Tat' response from the Terminal?",
    options: ["Permanently ban the CFS operator.", "Give them priority in the next round to be forgiving.", "Implement a penalty or lower priority for that CFS in the next interaction.", "Do nothing and absorb the cost."],
    answer: "Implement a penalty or lower priority for that CFS in the next interaction.",
    explanation: "Tit-for-Tat involves cooperating on the first move and then mirroring the opponent's previous move. If the CFS 'defects' (ignores the appointment), the terminal's reciprocal move is to also 'defect' (apply a penalty).",
  },
  {
    question: "The equation CTu = Wq + Tq + Wv + Tv + Ws + Ts represents the total process time. Which part of this process is MOST affected by yard congestion near the stacks?",
    options: ["Wq and Tq (Quay Crane times)", "Wv and Tv (Internal Truck times)", "Ws and Ts (Stack/eRTG times)", "This equation does not account for congestion."],
    answer: "Ws and Ts (Stack/eRTG times)",
    explanation: "Ws and Ts represent the waiting time (W) and service time (T) at the stacks, which are handled by the eRTGs. Yard congestion directly increases the time it takes for an eRTG to find and retrieve a container, thus increasing Ws and Ts.",
  },
  {
    question: "Using 'nudges' like real-time queue length information for truckers is an attempt to solve the El Farol problem by:",
    options: ["Increasing the service rate.", "Changing the dominant strategy.", "Providing better information so individuals can make more optimal collective decisions.", "Enforcing strict penalties for non-compliance."],
    answer: "Providing better information so individuals can make more optimal collective decisions.",
    explanation: "By giving truckers better information, they can self-regulate. If they see the queue is long, they can choose to delay their arrival, which collectively helps to smooth the arrival pattern without strict enforcement.",
  },
  {
    question: "A BCMP queuing network model is superior to a simple M/M/1 model for this terminal because:",
    options: ["It is easier to calculate.", "It can model the complex interactions between multiple stages (gates, yard, berth).", "It assumes a single server, which matches the terminal's single berth.", "It does not require data on arrival or service rates."],
    answer: "It can model the complex interactions between multiple stages (gates, yard, berth).",
    explanation: "A terminal is not a single queue but a network of queues (gate, yard, quay). A BCMP network model can represent these interconnected stages and how a bottleneck in one area (like the gate) affects performance in another (like the yard).",
  },
  {
    question: "The data shows an average import TTT of 32 mins and export TTT of 21 mins. What is the most likely reason for this difference?",
    options: ["Export trucks are faster than import trucks.", "The import process involves more complex documentation or seal verification steps at the gate.", "The North Block (exports) is more efficient than the South Block (imports).", "There are more gates for exports than for imports."],
    answer: "The import process involves more complex documentation or seal verification steps at the gate.",
    explanation: "Import TTT includes 'handle to gate out' time, which involves paperwork and customs/seal verification. This administrative process adds time to the import flow that is not present in the export flow, accounting for the longer TTT.",
  },
  {
    question: "Gate performance data shows overall moves per hour are significantly lower in non-peak hours (34-37) than peak hours (89-92). This indicates that:",
    options: ["The terminal is dangerously over-utilized at all times.", "There is significant spare capacity during non-peak hours that could be utilized.", "The staff works less hard during non-peak hours.", "The data is likely inaccurate as the numbers are too different."],
    answer: "There is significant spare capacity during non-peak hours that could be utilized.",
    explanation: "The low number of moves during non-peak hours is not due to a lack of ability to process trucks, but a lack of arriving trucks. This shows that the terminal has idle capacity that could be filled if truck arrivals were smoothed out.",
  },
  {
    question: "Given that 70% of gate movements happen in a 10-hour peak window, what does this imply about the terminal's resource utilization?",
    options: ["Resources are evenly utilized throughout the day.", "Resources are likely overwhelmed during peak hours and under-utilized otherwise.", "The terminal has perfectly optimized its resource allocation.", "More eRTGs are needed for non-peak hours."],
    answer: "Resources are likely overwhelmed during peak hours and under-utilized otherwise.",
    explanation: "This concentration of activity creates a 'feast or famine' scenario. During the 10-hour peak, resources (gates, staff, eRTGs) are stressed and over-utilized, while during the other 14 hours, they are significantly under-utilized.",
  },
  {
    question: "The proposal to reduce DWELL time to below 1.2 days is a strategic objective aimed at:",
    options: ["Increasing gate congestion.", "Improving yard space utilization and container velocity.", "Reducing the number of vessel calls.", "Lowering the average TTT."],
    answer: "Improving yard space utilization and container velocity.",
    explanation: "DWELL time is how long a container sits in the yard. Reducing it means containers are picked up faster, which frees up valuable yard space. This increases the terminal's effective capacity and the speed at which containers move through it (velocity).",
  },
  {
    question: "The chart 'Impact of Berth Occupancy on Waiting Times' suggests that a key strategy for this single-berth terminal should be:",
    options: ["Maximizing berth occupancy to 100% at all times.", "Slightly reducing vessel time at berth (e.g., through faster loading) to dramatically cut waiting times for the next vessel.", "Focusing only on gate performance, as berth performance cannot be changed.", "Adding a second berth, as it is the only possible solution."],
    answer: "Slightly reducing vessel time at berth (e.g., through faster loading) to dramatically cut waiting times for the next vessel.",
    explanation: "The chart shows a non-linear relationship. As berth occupancy gets high, even a small reduction in service time (time at berth) leads to a very large reduction in waiting time. This is a high-leverage improvement point.",
  },
  {
    question: "What key performance indicator (KPI) would be most effective for measuring the success of a newly implemented TAS/VDTW system?",
    options: ["The total number of TEUs handled per month.", "The reduction in variance of truck arrivals per hour.", "The number of employees trained on the new system.", "The total fuel consumed by eRTGs."],
    answer: "The reduction in variance of truck arrivals per hour.",
    explanation: "The primary goal of a TAS/VDTW is to smooth out truck arrivals. Therefore, the most direct measure of its success is whether the standard deviation or variance of hourly truck arrivals has decreased, indicating a more stable and predictable flow.",
  },
  {
    question: "The 'Handle to Gate out' time of 20 minutes is a significant portion of the import TTT. This suggests a bottleneck in which process?",
    options: ["Yard operations and eRTG speed.", "Vessel unloading at the quay.", "Administrative processes like document and seal verification.", "Truck travel time within the yard."],
    answer: "Administrative processes like document and seal verification.",
    explanation: "'Handle to Gate out' refers to the final steps after a container is loaded onto a truck. The significant time spent here points to delays in paperwork, customs clearance, or physical inspections at the exit gate, not yard or quay operations.",
  },
  {
    question: "The proposed solution of 'Dynamic Scheduling' is superior to a fixed TAS because it:",
    options: ["Provides a simple, unchanging schedule for truckers.", "Allows the terminal to adapt to real-time events like vessel delays or sudden traffic.", "Requires less data to operate effectively.", "Is less expensive to implement than a fixed system."],
    answer: "Allows the terminal to adapt to real-time events like vessel delays or sudden traffic.",
    explanation: "A fixed TAS is rigid. A dynamic system can adjust appointments in real-time based on actual operating conditions (e.g., if a vessel is late, it can automatically reschedule the associated truck appointments), making it more resilient and efficient.",
  },
  {
    question: "Why is 'Stakeholder Collaboration', particularly with CFS operators, critical for the success of an integrated TAS?",
    options: ["Because CFS operators control the customs clearance process.", "Because the TAS needs to be integrated with CFS operational constraints and schedules.", "Because CFS operators own the trucks.", "Because the terminal is legally required to consult them."],
    answer: "Because the TAS needs to be integrated with CFS operational constraints and schedules.",
    explanation: "A TAS cannot succeed if it ignores the operational realities of its users. CFS operators have their own schedules and constraints. Collaboration ensures the TAS is designed to work with their processes, increasing adoption and effectiveness.",
  },
  {
    question: "What is the primary risk of using 'nudges' to manage stakeholder behavior?",
    options: ["They are illegal and will result in fines.", "They might be ignored, or could lead to unintended consequences if designed poorly.", "They are more expensive than building new infrastructure.", "They only work for a single stakeholder group."],
    answer: "They might be ignored, or could lead to unintended consequences if designed poorly.",
    explanation: "Nudges rely on influencing choice, not forcing it. Their main risk is that people may not respond to the nudge as intended, or the nudge might inadvertently create a different, unforeseen problem (e.g., everyone reacting to the same information in the same way).",
  },
  {
    question: "The recommendation to 'Request all CFS Trucks to have a good visible BAT NO display' is a low-cost intervention aimed at improving what specific process?",
    options: ["Speeding up gate entry.", "Assisting the RTG operator with faster and more accurate container identification.", "Helping customs officers identify trucks for inspection.", "Reducing truck turnaround time at the exit."],
    answer: "Assisting the RTG operator with faster and more accurate container identification.",
    explanation: "The BAT NO (Bay-Tier-Row number) tells the eRTG operator the exact yard location of the container. A clear, visible display allows the operator to quickly identify the correct truck, reducing search time and speeding up the container retrieval process.",
  },
  {
    question: "A pilot program is suggested before a full-scale TAS implementation. What is the main strategic benefit of this approach?",
    options: ["It is a way to delay the project indefinitely.", "It allows for testing, data collection, and adjustment of the system in a controlled environment.", "It satisfies the local community's demands for slower change.", "It is a requirement for securing project financing."],
    answer: "It allows for testing, data collection, and adjustment of the system in a controlled environment.",
    explanation: "A pilot program de-risks the full implementation. It allows the terminal to test assumptions, identify unforeseen problems, and refine the system with a small group of users before investing in a large-scale, terminal-wide rollout.",
  },
  {
    question: "Implementing 'Appointment Quotas' to limit trucks to 60 per hour is a direct strategy to manage which parameter of a queueing system?",
    options: ["The service rate (μ)", "The arrival rate (λ)", "The number of servers", "The queue discipline"],
    answer: "The arrival rate (λ)",
    explanation: "Quotas are a form of 'admission control'. They directly manipulate the rate at which customers (trucks) are allowed to enter the system, which is the definition of the arrival rate (λ).",
  },
  {
    question: "Which of the proposed solutions most directly addresses the 'Tragedy of the Commons'?",
    options: ["Installing more eRTGs in the North Block.", "Establishing a shared digital platform for real-time communication between the terminal and CFS operators.", "Increasing the storage capacity of the yard.", "Requesting drivers to follow safety procedures."],
    answer: "Establishing a shared digital platform for real-time communication between the terminal and CFS operators.",
    explanation: "The Tragedy of the Commons arises from a lack of coordination and communication. A shared platform provides this, allowing stakeholders to see the state of the shared resource (the terminal) and coordinate their actions for mutual benefit, rather than acting solely on individual information.",
  },
  {
    question: "Why might a 'one size fits all' TAS/VDTW system be ineffective for this terminal?",
    options: ["Because import and export flows have different characteristics and peak times.", "Because the system cannot handle different types of trucks.", "Because the single berth makes scheduling impossible.", "Because the terminal handles both domestic and international cargo."],
    answer: "Because import and export flows have different characteristics and peak times.",
    explanation: "The case study shows that import and export processes have different timings, durations, and dependencies. An effective system must be tailored to these different characteristics rather than imposing a single, rigid schedule on both.",
  },
  {
    question: "The concept of 'non-stationary modeling' is critical for this terminal because:",
    options: ["The terminal is physically moving due to coastal erosion.", "The arrival rate of trucks is not constant but changes predictably throughout the day.", "The eRTGs are not stationary and move along the stacks.", "The vessels are non-stationary objects."],
    answer: "The arrival rate of trucks is not constant but changes predictably throughout the day.",
    explanation: "A 'stationary' process has statistical properties (like the average arrival rate) that are constant over time. This terminal's arrival rate is non-stationary because it has predictable peaks and troughs, which must be accounted for in any accurate model.",
  },
  {
    question: "A potential unintended negative consequence of a very strict TAS could be:",
    options: ["Reduced gate congestion.", "Loss of business if trucking companies perceive the system as too rigid and inflexible.", "Improved vessel turnaround times.", "Lower fuel consumption by idling trucks."],
    answer: "Loss of business if trucking companies perceive the system as too rigid and inflexible.",
    explanation: "While a TAS aims to improve efficiency, if it is too rigid and doesn't account for the operational realities of truckers (e.g., traffic jams, delays at warehouses), they may find it too difficult to comply with and choose to take their business to a more flexible competitor.",
  },
  {
    question: "The case study highlights that the terminal is operating at 'almost full design throughput capacity'. What is the primary strategic risk for the terminal's long-term growth?",
    options: ["Inability to attract new shipping lines due to lack of spare capacity.", "Increased maintenance costs for equipment.", "Difficulty in retaining skilled labor.", "Higher insurance premiums due to operational risk."],
    answer: "Inability to attract new shipping lines due to lack of spare capacity.",
    explanation: "A terminal that is already at full capacity has no room to grow. It cannot easily accommodate new services or increased volumes from existing customers, which limits its future revenue and market share potential.",
  },
  {
    question: "The Prisoner's Dilemma model shows the highest combined benefit when both parties cooperate. What is the strongest 'nudge' the terminal could implement to encourage this cooperative behavior from CFS operators?",
    options: ["Sending angry emails for non-compliance.", "Offering priority gate access or preferential slots for CFS operators who consistently adhere to the TAS.", "Publishing a list of non-compliant operators.", "Charging a small fee for using the TAS."],
    answer: "Offering priority gate access or preferential slots for CFS operators who consistently adhere to the TAS.",
    explanation: "This is a strong positive incentive. It directly rewards the desired behavior (cooperation) with a valuable commodity (faster service), making it economically rational for the CFS operator to adhere to the system.",
  },
  {
    question: "Given the high number of 'unproductive moves' for coastal boxes, which operational area is most likely being strained?",
    options: ["Gate processing efficiency.", "Customs clearance speed.", "Yard planning and eRTG utilization.", "Vessel berthing and mooring operations."],
    answer: "Yard planning and eRTG utilization.",
    explanation: "Unproductive moves happen when a container needs to be moved out of the way to access another container. This is a classic symptom of a congested or poorly organized yard, directly increasing the workload and inefficiency of the eRTGs.",
  },
  {
    question: "How does the single berth amplify the negative effects of truck arrival congestion?",
    options: ["It has no connection to truck congestion.", "A single berth means vessel schedules are tightly packed, so any delay in loading (caused by truck bunching) can create a cascading effect.", "It forces all trucks to use a single gate.", "It limits the total number of containers that can be stored."],
    answer: "A single berth means vessel schedules are tightly packed, so any delay in loading (caused by truck bunching) can create a cascading effect.",
    explanation: "With multiple berths, a delay on one vessel might not affect another. With a single berth, there is no buffer. Any delay in loading a vessel (e.g., because export containers are stuck in gate congestion) immediately delays the next vessel waiting to dock, causing a chain reaction of delays.",
  },
  {
    question: "What is the fundamental trade-off the terminal must manage when implementing 'Appointment Quotas'?",
    options: ["Security vs. Speed.", "Maximizing gate throughput vs. maintaining a smooth, uncongested flow.", "Employee satisfaction vs. customer satisfaction.", "Environmental impact vs. profitability."],
    answer: "Maximizing gate throughput vs. maintaining a smooth, uncongested flow.",
    explanation: "Setting a low quota creates a very smooth flow but may leave the gates idle at times (under-utilization). Setting a high quota increases throughput but risks creating congestion if there are any disruptions. The terminal must find the right balance.",
  },
  {
    question: "Which of the 'long-term strategies' would be most effective in ensuring scalability for the terminal?",
    options: ["Implementing 'nudges' for truck drivers.", "Conducting regular stakeholder meetings.", "Capacity expansion and technological integration (automation).", "Improving the BAT NO display on trucks."],
    answer: "Capacity expansion and technological integration (automation).",
    explanation: "While other options improve efficiency, only physical capacity expansion (more land, more berths, more equipment) and automation (which increases the throughput of existing assets) can fundamentally increase the terminal's maximum scalable capacity.",
  },
  {
    question: "The fact that export loading only begins 6-8 hours after a vessel berths suggests an operational strategy of:",
    options: ["Prioritizing vessel stability by unloading imports first.", "Waiting for all export trucks to arrive before starting.", "Giving customs officers a rest period.", "Performing maintenance on the gantries before loading."],
    answer: "Prioritizing vessel stability by unloading imports first.",
    explanation: "Large container vessels must be unloaded in a specific sequence to maintain stability and balance. Typically, a significant number of import containers are unloaded first before loading can begin, ensuring the ship remains safe and stable at the berth.",
  },
  {
    question: "Why is a collaborative platform for communication between the terminal and CFS operators a more robust solution than one-way SMS alerts?",
    options: ["It allows for two-way information exchange, helping to resolve exceptions and constraints proactively.", "It is cheaper to implement than an SMS system.", "It can be used to penalize non-compliant operators.", "It satisfies government regulatory requirements."],
    answer: "It allows for two-way information exchange, helping to resolve exceptions and constraints proactively.",
    explanation: "One-way communication is rigid. A two-way platform allows for dialogue. A CFS can alert the terminal to a problem (e.g., their truck is stuck in traffic), and the terminal can respond, perhaps by reassigning the appointment slot. This makes the entire system more flexible and resilient.",
  },
  {
    question: "The case mentions 'Suboptimal use of eRTG leads to increased energy consumption'. This is most likely happening during peak hours due to:",
    options: ["eRTGs being turned off to save power.", "Excessive, inefficient movements (re-shuffling) to locate containers buried in congested stacks.", "eRTGs operating at a slower, more energy-efficient speed.", "A lack of trained eRTG operators."],
    answer: "Excessive, inefficient movements (re-shuffling) to locate containers buried in congested stacks.",
    explanation: "When the yard is congested, containers are often 'buried' under others. To retrieve one, the eRTG must perform multiple unproductive moves, lifting other containers out of the way and putting them back. Each move consumes energy, so more moves per container means higher energy consumption.",
  },
  {
    question: "In the context of 'Tragedy of the Commons', a CFS sending a truck to the terminal immediately after customs clearance (regardless of the time) is an example of:",
    options: ["A cooperative action for the common good.", "An individual agent optimizing its own interest at the expense of the shared resource (the terminal).", "A strategy to reduce fuel consumption.", "An action mandated by the port authority."],
    answer: "An individual agent optimizing its own interest at the expense of the shared resource (the terminal).",
    explanation: "The CFS is acting in its own immediate interest ('get my truck processed now'). When all CFS operators do this, they collectively overwhelm the shared resource (the terminal's gate and yard), creating congestion that harms everyone.",
  },
  {
    question: "What does the analysis of the 'Handle to Gate out' time suggest about where process improvement efforts should be focused for imports?",
    options: ["On the quay cranes to speed up unloading.", "On internal truck drivers to reduce travel time.", "On streamlining the paperwork and physical inspection processes at the exit.", "On expanding the South Block yard space."],
    answer: "On streamlining the paperwork and physical inspection processes at the exit.",
    explanation: "This metric specifically measures the time from when a container is on the truck to when it leaves the terminal. A long duration here points directly to bottlenecks in the final exit process, which typically involves documentation checks, seal verification, and customs inspections.",
  },
  {
    question: "The effectiveness of the proposed VDTW system is most dependent on what external factor?",
    options: ["The price of diesel fuel.", "The accuracy and reliability of vessel schedules provided by shipping lines.", "The number of lanes on the public road leading to the terminal.", "The local weather patterns."],
    answer: "The accuracy and reliability of vessel schedules provided by shipping lines.",
    explanation: "A Vessel-Dependent Time Window system schedules truck arrivals based on the vessel's estimated arrival time. If the vessel schedule is inaccurate or unreliable, the entire truck appointment schedule will be wrong, rendering the system ineffective.",
  },
  {
    question: "From a systems thinking perspective, the terminal's congestion problem is a classic example of a:",
    options: ["Reinforcing feedback loop.", "Balancing feedback loop.", "Bottleneck, where the capacity of the entire system is limited by a single component.", "System with no defined boundaries."],
    answer: "Bottleneck, where the capacity of the entire system is limited by a single component.",
    explanation: "A bottleneck is a point in a system whose limited capacity reduces the capacity of the entire system. In this case, the gate's inability to handle the bunched arrival of trucks is the primary bottleneck that constrains the terminal's overall throughput.",
  },
  {
    question: "Which concept from the presentation best explains why adding a few berths can drastically reduce queuing, even at similar occupancy levels?",
    options: ["Murphy's General Laws.", "The El Farol Problem.", "The law of diminishing returns in queueing systems.", "The non-linear relationship between utilization and waiting time in a queueing system."],
    answer: "The non-linear relationship between utilization and waiting time in a queueing system.",
    explanation: "Queueing theory shows that as utilization of a server approaches 100%, waiting time increases exponentially. Adding more servers (berths) reduces the utilization of each one, moving the system away from the steep part of the curve and dramatically cutting wait times.",
  },
  {
    question: "If a TAS/VDTW system successfully distributes truck arrivals evenly, what impact would this have on the required peak capacity of the eRTGs?",
    options: ["The required peak capacity would increase.", "It would have no impact on eRTG capacity.", "The required peak capacity would decrease, allowing for smoother, more consistent utilization.", "It would necessitate the purchase of more eRTGs."],
    answer: "The required peak capacity would decrease, allowing for smoother, more consistent utilization.",
    explanation: "A smooth flow of trucks to the gate leads to a smooth flow of containers to the yard. This eliminates the massive peaks in demand for eRTG services, meaning the terminal can operate effectively with less peak capacity and achieve more consistent, efficient utilization of its existing equipment.",
  },
  {
    question: "The 'Tit-for-Tat' strategy requires 'forgiveness'. In the terminal context, what would this look like?",
    options: ["If a non-compliant CFS adheres to the schedule in the next round, the terminal removes any penalty.", "Banning the CFS permanently.", "Ignoring all future non-compliance from that CFS.", "Reporting the CFS to the port authority."],
    answer: "If a non-compliant CFS adheres to the schedule in the next round, the terminal removes any penalty.",
    explanation: "'Forgiveness' in Tit-for-Tat means not holding a grudge. After responding to a defection with a defection (a penalty), if the other player returns to cooperation (adheres to the schedule), you must also immediately return to cooperation (remove the penalty) to restore trust.",
  },
  {
    question: "Why is analyzing historical data on vessel schedules and truck arrivals a critical first step before designing a TAS?",
    options: ["To satisfy the project auditors.", "To identify the patterns and variances that the new system must be designed to manage.", "To create a report for the local community.", "It is not critical; one can use industry averages."],
    answer: "To identify the patterns and variances that the new system must be designed to manage.",
    explanation: "An effective system must be based on reality. Analyzing historical data reveals the specific patterns of demand volatility, peak times, and sources of variance. The TAS can then be designed specifically to counteract and manage these observed patterns.",
  },
  {
    question: "A key risk in implementing a TAS is 'stakeholder resistance'. This resistance is most likely to come from:",
    options: ["The terminal's own management.", "Shipping lines who benefit from the current system.", "Truckers and CFS operators who may perceive a loss of flexibility.", "The customs authority."],
    answer: "Truckers and CFS operators who may perceive a loss of flexibility.",
    explanation: "Currently, truckers and CFS operators have the flexibility to arrive whenever they want. A TAS, by definition, restricts this flexibility. This perceived loss of control is a common source of resistance that must be managed through collaboration and demonstrating the mutual benefits of the system.",
  },
  {
    question: "The case suggests a solution is to 'establish priority lanes for trucks that comply'. This is an example of what kind of behavioral intervention?",
    options: ["A punitive measure.", "An incentive-based nudge.", "A regulatory requirement.", "A random assignment."],
    answer: "An incentive-based nudge.",
    explanation: "This intervention doesn't punish non-compliance directly but rewards compliance with a desirable outcome (faster service). It 'nudges' truckers towards the desired behavior by making it the more attractive option, without forcing them.",
  },
  {
    question: "What is the most significant challenge in using a mathematical model like BCMP for a real-world terminal?",
    options: ["The math is too complex for computers to solve.", "The model's accuracy is highly dependent on the quality and availability of real-time input data.", "It is impossible to model human behavior.", "The models are outdated and no longer relevant."],
    answer: "The model's accuracy is highly dependent on the quality and availability of real-time input data.",
    explanation: "Sophisticated models like BCMP are powerful, but their output is only as good as their input ('garbage in, garbage out'). The model needs accurate, real-time data on arrival rates, service times, and system state to produce reliable predictions and insights.",
  },
  {
    question: "The fact that import CFSs 'rush trucks in to pick up their boxes' with 'no queuing discipline' after unloading commences is a behavior driven by:",
    options: ["A desire to create congestion.", "A competitive need to get their containers processed and returned as quickly as possible.", "A lack of understanding of terminal operations.", "Instructions from the shipping lines."],
    answer: "A competitive need to get their containers processed and returned as quickly as possible.",
    explanation: "For a CFS, the speed at which they can retrieve an imported container, unload it, and return the empty container to the terminal (de-stuffing) is a key competitive advantage. This drives them to rush to the terminal to be first in line, creating a chaotic race.",
  },
  {
    question: "The terminal's ability to handle gate-ins for three vessels simultaneously while only having one berth creates a mismatch that leads to:",
    options: ["A surplus of containers in the yard well before the vessel is ready to be loaded.", "A shortage of trucks at the gate.", "Idle time for the quay cranes.", "Faster vessel turnaround times."],
    answer: "A surplus of containers in the yard well before the vessel is ready to be loaded.",
    explanation: "The terminal accepts export containers for vessels that are not yet at the berth. This means containers arrive and are stored in the yard, sometimes for days, waiting for their vessel. This increases yard congestion and the number of unproductive moves required later.",
  },
  {
    question: "Ultimately, the proposed integrated TAS/VDTW system aims to transform the terminal's gate operations from a reactive, chaotic system to one that is:",
    options: ["Fully automated and requiring no human intervention.", "More complex and difficult to manage.", "Proactive, coordinated, and predictable.", "Closed to all but a few preferred trucking companies."],
    answer: "Proactive, coordinated, and predictable.",
    explanation: "The current system is reactive; it just deals with trucks as they show up. A TAS/VDTW system makes the terminal proactive, allowing it to plan and coordinate arrivals in advance, leading to a much more predictable and efficient operation for all stakeholders.",
  },
  {
    question: "A port's single gate has truck arrivals that follow a Poisson distribution and service times that are exponentially distributed. What is the correct Kendall's notation for this system?",
    options: ["M/M/1", "M/D/1", "G/G/c", "M/M/c"],
    answer: "M/M/1",
    explanation: "Kendall's notation is A/B/c. 'A' is the arrival distribution, 'B' is the service distribution, and 'c' is the number of servers. 'M' stands for Markovian (or memoryless), which corresponds to Poisson arrivals and exponential service times. '1' indicates a single server (the gate).",
  },
  {
    question: "In Kendall's notation A/B/c, what does the 'c' represent?",
    options: ["The capacity of the queue", "The number of parallel servers", "The customer population size", "The arrival distribution"],
    answer: "The number of parallel servers",
    explanation: "The 'c' in Kendall's notation specifies the number of parallel service channels or servers in the system. For example, a terminal with three gates operating in parallel would be represented with c=3.",
  },
  {
    question: "A terminal's two export gates operate in parallel. The system can be described using the notation M/M/2. What does this imply?",
    options: ["There is only one gate, but it works twice as fast.", "Arrivals are Markovian, service times are Markovian, and there are two servers.", "Arrivals are deterministic, service times are Markovian, and there are two queues.", "The system can handle two trucks at a time, in total."],
    answer: "Arrivals are Markovian, service times are Markovian, and there are two servers.",
    explanation: "Breaking down M/M/2: The first 'M' means Markovian (Poisson) arrivals. The second 'M' means Markovian (exponential) service times. The '2' means there are two parallel servers (gates).",
  },
  {
    question: "On average, 20 trucks arrive at the terminal gate per hour (λ). The average truck spends 0.25 hours in the system (W). According to Little's Law, what is the average number of trucks in the system (L)?",
    options: ["4 trucks", "5 trucks", "80 trucks", "0.0125 trucks"],
    answer: "5 trucks",
    explanation: "Little's Law states that the average number of items in a system (L) is equal to the average arrival rate (λ) multiplied by the average time an item spends in the system (W). The formula is L = λ * W. In this case, L = 20 trucks/hour * 0.25 hours = 5 trucks.",
  },
  {
    question: "A terminal has an average of 10 trucks (L) in its system at any time. The system sees an average arrival rate of 40 trucks per hour (λ). What is the average time (W) a truck spends in the system?",
    options: ["4 hours", "0.25 hours (15 minutes)", "400 minutes", "2.5 minutes"],
    answer: "0.25 hours (15 minutes)",
    explanation: "By rearranging Little's Law (L = λ * W), we get W = L / λ. In this case, W = 10 trucks / 40 trucks per hour = 0.25 hours. To convert to minutes, 0.25 * 60 = 15 minutes.",
  },
  {
    question: "A gate can service 50 trucks per hour (μ). On a busy day, trucks arrive at a rate of 40 trucks per hour (λ). What is the traffic intensity (ρ) of the gate?",
    options: ["1.25", "0.80", "90", "10"],
    answer: "0.80",
    explanation: "Traffic intensity (ρ), also known as utilization, is the ratio of the arrival rate (λ) to the service rate (μ). The formula is ρ = λ / μ. Here, ρ = 40 / 50 = 0.80, or 80% utilization.",
  },
  {
    question: "For a simple M/M/1 queue, if the service rate (μ) is 30 trucks/hour and the arrival rate (λ) is 20 trucks/hour, what is the average time a truck spends in the entire system (W)?",
    options: ["3 minutes", "0.1 hours (6 minutes)", "0.5 hours (30 minutes)", "1.5 hours"],
    answer: "0.1 hours (6 minutes)",
    explanation: "The formula for the average time in an M/M/1 system (W) is 1 / (μ - λ). In this case, W = 1 / (30 - 20) = 1 / 10 = 0.1 hours. To convert to minutes, 0.1 * 60 = 6 minutes.",
  },
  {
    question: "In a stable M/M/1 queueing system, what must be true about the traffic intensity (ρ)?",
    options: ["ρ must be greater than 1", "ρ must be equal to 1", "ρ must be less than 1", "ρ must be equal to 0"],
    answer: "ρ must be less than 1",
    explanation: "For a queue to be stable (i.e., not grow to infinity), the average service rate must be greater than the average arrival rate. This means the traffic intensity ρ (which is λ/μ) must be less than 1.",
  },
  {
    question: "Using the M/M/1 model where μ=30 trucks/hour and λ=20 trucks/hour, what is the average number of trucks in the system (L)?",
    options: ["1 truck", "1.5 trucks", "2 trucks", "10 trucks"],
    answer: "2 trucks",
    explanation: "This can be solved in two ways. Using the formula L = λ / (μ - λ), we get L = 20 / (30 - 20) = 20 / 10 = 2 trucks. Alternatively, using Little's Law (L = λ * W) and our previous calculation that W = 0.1 hours, L = 20 * 0.1 = 2 trucks.",
  },
  {
    question: "In the Prisoner's Dilemma scenario between the Terminal and a Trucker, what is the 'dominant strategy' for each player in a single, non-repeated interaction?",
    options: ["To Cooperate, hoping the other party does too.", "To Defect (act in one's own immediate self-interest), regardless of the other's action.", "To choose randomly.", "To wait for the other party to act first."],
    answer: "To Defect (act in one's own immediate self-interest), regardless of the other's action.",
    explanation: "A dominant strategy is the best choice for a player regardless of what the other player chooses. In a single-shot Prisoner's Dilemma, defecting always yields a better or equal outcome than cooperating, which is why it's the rational choice, even though it leads to a worse collective result.",
  },
  {
    question: "How does the 'Tit-for-Tat' strategy solve the Prisoner's Dilemma in a repeated game scenario?",
    options: ["By always defecting to ensure maximum personal gain.", "By encouraging long-term cooperation through a pattern of initial cooperation and reciprocal actions.", "By introducing a third party to enforce cooperation.", "By changing the payoffs to make cooperation the dominant strategy in a single game."],
    answer: "By encouraging long-term cooperation through a pattern of initial cooperation and reciprocal actions.",
    explanation: "Tit-for-Tat builds trust. It starts by cooperating and then punishes defection but is also quick to forgive. This simple, reciprocal strategy creates a stable path to long-term cooperation because both players learn that cooperating is more beneficial over many interactions.",
  },
  {
    question: "The El Farol Problem is about avoiding a venue if you expect it to be too crowded. How does a TAS with published, real-time updates on gate congestion act as a solution?",
    options: ["It increases the 'capacity' of the venue.", "It forces everyone to arrive at the same time.", "It provides information, allowing individuals to self-regulate and distribute their arrivals more evenly.", "It fines people for arriving at peak times."],
    answer: "It provides information, allowing individuals to self-regulate and distribute their arrivals more evenly.",
    explanation: "The core of the El Farol problem is a lack of information, forcing people to guess. A TAS provides that information, acting as a coordinating signal. If truckers see congestion is high, they can choose to wait, which helps reduce the congestion for everyone.",
  },
  {
    question: "To resolve the 'Tragedy of the Commons' at the terminal, where the shared resource is gate/yard capacity, which behavioral intervention is most effective?",
    options: ["Asking drivers to be more considerate.", "Establishing clear rules, communication, and incentives for cooperation, like a well-managed appointment system.", "Ignoring the problem and letting it self-correct.", "Closing the terminal during peak hours."],
    answer: "Establishing clear rules, communication, and incentives for cooperation, like a well-managed appointment system.",
    explanation: "The Tragedy of the Commons is solved by managing the common resource. This involves creating a system (like a TAS) that establishes rules for access, communicates the status of the resource, and provides incentives to encourage behavior that preserves the resource for everyone.",
  },
  {
    question: "A behavioral 'nudge' is intended to:",
    options: ["Coerce individuals into a specific action through penalties.", "Subtly guide individuals towards a better choice without restricting their freedom.", "Provide misleading information to manipulate outcomes.", "Replace the need for any system or rules."],
    answer: "Subtly guide individuals towards a better choice without restricting their freedom.",
    explanation: "The key principle of a nudge, from behavioral economics, is that it influences choice without taking away the freedom to choose. It changes the 'choice architecture' to make the better option easier or more appealing.",
  },
  {
    question: "Sending an SMS to a trucker saying '70% of drivers with appointments in the next hour are experiencing delays of less than 5 minutes' is an example of what kind of nudge?",
    options: ["A fine for being late.", "A social proof nudge.", "A command and control instruction.", "A trick to make them arrive late."],
    answer: "A social proof nudge.",
    explanation: "'Social proof' is a psychological phenomenon where people conform to the actions of others under the assumption that those actions are reflective of the correct behavior. This message signals that complying with appointments is the normal and successful behavior, encouraging others to do the same.",
  },
  {
    question: "What is the key difference between a 'nudge' and a 'mandate' in the context of managing truck arrivals?",
    options: ["There is no difference.", "A nudge uses incentives/information to influence choice, while a mandate uses rules and penalties to compel it.", "Nudges are more expensive than mandates.", "Mandates are only used for security, while nudges are for efficiency."],
    answer: "A nudge uses incentives/information to influence choice, while a mandate uses rules and penalties to compel it.",
    explanation: "A nudge (e.g., a priority lane for on-time trucks) preserves freedom of choice. A mandate (e.g., 'trucks without an appointment will be denied entry') removes freedom of choice and compels a certain action through rules and enforcement.",
  },
  {
    question: "If a terminal gate's service rate (μ) is 25 trucks per hour, but the arrival rate (λ) surges to 30 trucks per hour, what will happen to the queue?",
    options: ["The queue will shrink.", "The queue will remain stable.", "The queue will grow indefinitely over time.", "The service rate will automatically increase."],
    answer: "The queue will grow indefinitely over time.",
    explanation: "This describes an unstable queue where the arrival rate (λ) is greater than the service rate (μ). For every 25 trucks that are serviced, 30 more arrive, so the queue will grow by a net of 5 trucks every hour and will never clear.",
  },
  {
    question: "The mathematical formula for Average Time a truck spends in the System (W) in an M/M/1 queue is W = 1 / (μ - λ). What does this formula tell you about the system as λ approaches μ?",
    options: ["The waiting time approaches zero.", "The waiting time approaches infinity.", "The waiting time remains constant.", "The formula becomes invalid."],
    answer: "The waiting time approaches infinity.",
    explanation: "As the arrival rate (λ) gets closer and closer to the service rate (μ), the denominator (μ - λ) gets closer and closer to zero. Dividing 1 by a very small positive number results in a very large number. This shows mathematically why waiting times explode as a system nears 100% utilization.",
  },
  {
    question: "Which of these is a key assumption of the basic M/M/1 queueing model?",
    options: ["Trucks arrive in predictable, evenly spaced batches.", "The queue has an infinite capacity, and the customer population is infinite.", "The server takes a break after every 10 trucks.", "There are multiple servers working in parallel."],
    answer: "The queue has an infinite capacity, and the customer population is infinite.",
    explanation: "The standard M/M/1 model makes several simplifying assumptions to be mathematically tractable, including that the queue can theoretically hold an infinite number of customers and that the population from which customers arrive is also infinite.",
  },
  {
    question: "The case study's core issue, truck arrival bunching, violates which key assumption of the simple Poisson arrival process ('M' in M/M/1)?",
    options: ["The assumption that arrivals are independent and memoryless.", "The assumption of a single server.", "The assumption of exponential service times.", "The assumption of an infinite queue."],
    answer: "The assumption that arrivals are independent and memoryless.",
    explanation: "A Poisson process assumes that arrivals are random and independent of one another. 'Bunching' means that arrivals are not independent; the arrival of one truck is highly correlated with the arrival of another in the same time window. This is why more advanced, non-stationary models are needed.",
  }
];
