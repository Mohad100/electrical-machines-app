import React from 'react';
import type { Topic } from './types.ts';

const DCIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 5V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 5V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 21V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 21V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="8" y="10" width="2" height="4" rx="1" fill="currentColor"/>
        <rect x="14" y="10" width="2" height="4" rx="1" fill="currentColor"/>
    </svg>
);

const TransformerIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="5" width="16" height="14" rx="1" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 9H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 12H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 15H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 5V2.5C8 2.22386 8.22386 2 8.5 2H9.5C9.77614 2 10 2.22386 10 2.5V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 19V21.5C14 21.7761 14.2239 22 14.5 22H15.5C15.7761 22 16 21.7761 16 21.5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="5" cy="17" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="19" cy="7" r="2" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
);

const InductionMotorIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 2V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 22V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M22 12L17 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M2 12L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19.0711 4.92896L15.5355 8.46449" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.92896 19.0711L8.46449 15.5355" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19.071 19.0711L15.5355 15.5355" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.92891 4.92896L8.46444 8.46449" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const SynchronousMotorIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 8V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 22V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 12L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 5.5V3.5H14V5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 18.5V20.5H14V18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const MagneticCircuitIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21C15.866 21 19 17.866 19 14V10C19 6.13401 15.866 3 12 3C8.13401 3 5 6.13401 5 10V14C5 17.866 8.13401 21 12 21Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M5 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M21 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M5 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M13 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);


export const TOPICS: Topic[] = [
    {
        name: 'DC Machines',
        description: 'Explore the principles of Direct Current motors and generators, their construction, and applications.',
        icon: <DCIcon />,
        explanationContent: `
# DC Machines

## Introduction
A DC machine is an electromechanical energy conversion device that converts mechanical energy into DC electrical energy (a DC generator) or DC electrical energy into mechanical energy (a DC motor). The principle of operation is based on Faraday's laws of electromagnetic induction and Lorentz force.

## Construction
A DC machine consists of two main parts:
- **Stator:** The stationary part which provides the main magnetic field. It consists of a yoke, pole cores, pole shoes, and field windings.
- **Rotor (Armature):** The rotating part which houses the armature conductors. It consists of an armature core, armature winding, commutator, and brushes.

## Principle of Operation
### As a Generator
When the armature is rotated by a prime mover in the magnetic field, an EMF is induced in the armature conductors according to Faraday's law of electromagnetic induction.
### As a Motor
When a DC supply is given to the armature conductors through the brushes, the conductors carry current and experience a force or torque, causing the rotor to rotate. The induced EMF here is called back EMF ($E_b$) and it opposes the supply voltage.

## Key Equations
- **EMF Equation (Generator):** $E_g = \\frac{\\phi Z N P}{60 A}$
- **Torque Equation (Motor):** $T_a = \\frac{1}{2\\pi} \\phi Z I_a \\left(\\frac{P}{A}\\right)$
- **Voltage Equation (Motor):** $V = E_b + I_a R_a$
Where $\\phi$ is flux, $Z$ is conductors, $N$ is speed (RPM), $P$ is poles, $A$ is parallel paths, $I_a$ is armature current, $R_a$ is armature resistance.

## Practical Calculation Exercise
A 4-pole, DC shunt motor has a lap-wound armature with 600 conductors. The flux per pole is 0.05 Wb. The armature resistance is 0.2 $\\Omega$. If the motor is connected to a 250 V DC supply and draws an armature current of 50 A, calculate the back EMF and the speed of the motor.

### Solution
1.  **Calculate Back EMF ($E_b$):**
    Using the voltage equation for a motor: $V = E_b + I_a R_a$
    We can rearrange it to find $E_b$: $E_b = V - I_a R_a$
    Given values: $V = 250\\ V$, $I_a = 50\\ A$, $R_a = 0.2\\ \\Omega$
    $E_b = 250 - (50 \\times 0.2) = 250 - 10 = 240\\ V$

2.  **Calculate Speed (N):**
    Using the EMF equation: $E_b = \\frac{\\phi Z N P}{60 A}$
    We can rearrange it to find $N$: $N = \\frac{E_b \\times 60 A}{\\phi Z P}$
    Given values: $E_b = 240\\ V$, $\\phi = 0.05\\ Wb$, $Z = 600$, $P = 4$.
    For a lap-wound armature, the number of parallel paths ($A$) is equal to the number of poles ($P$), so $A=4$.
    $N = \\frac{240 \\times 60 \\times 4}{0.05 \\times 600 \\times 4} = \\frac{57600}{120} = 480\\ RPM$

The back EMF is 240 V and the motor runs at a speed of 480 RPM.
`,
    },
    {
        name: 'Transformers',
        description: 'Understand how transformers work, their types, and their vital role in power systems.',
        icon: <TransformerIcon />,
        explanationContent: `
# Transformers

## Introduction
A transformer is a static electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. A varying current in one coil of the transformer produces a varying magnetic field, which in turn induces a voltage in a second coil.

## Principle of Operation
The working principle of a transformer is based on **mutual induction**. When an alternating voltage is applied to the primary winding, it creates an alternating magnetic flux in the core. This flux links with the secondary winding and induces an EMF in it.

## Construction
A transformer consists of a magnetic core and two windings (primary and secondary). The core provides a low reluctance path for the magnetic flux and is usually made of laminated silicon steel to reduce eddy current losses.

## Key Equations
- **EMF Equation:** $E = 4.44 f N \\phi_{max}$
- **Turns Ratio (Voltage Ratio):** $\\frac{V_2}{V_1} = \\frac{N_2}{N_1} = K$
- **Current Ratio:** $\\frac{I_1}{I_2} = \\frac{N_2}{N_1} = K$
Where $f$ is frequency, $N$ is turns, $\\phi_{max}$ is max flux, $V$ is voltage, $I$ is current, and $K$ is the transformation ratio.

## Practical Calculation Exercise
A single-phase transformer has 400 primary turns and 1000 secondary turns. The primary is connected to a 50 Hz, 500 V supply. Assuming it's an ideal transformer, determine:
1. The secondary voltage.
2. The primary and secondary currents if the secondary is connected to a load of 20 kVA.

### Solution
1.  **Calculate Secondary Voltage ($V_2$):**
    Using the voltage ratio formula: $\\frac{V_2}{V_1} = \\frac{N_2}{N_1}$
    We can rearrange to find $V_2$: $V_2 = V_1 \\times \\frac{N_2}{N_1}$
    Given values: $V_1 = 500\\ V$, $N_1 = 400$, $N_2 = 1000$
    $V_2 = 500 \\times \\frac{1000}{400} = 500 \\times 2.5 = 1250\\ V$

2.  **Calculate Currents ($I_1$ and $I_2$):**
    The apparent power ($S$) is given as 20 kVA, which is 20,000 VA.
    For the secondary side: $S = V_2 \\times I_2$
    Rearranging for $I_2$: $I_2 = \\frac{S}{V_2} = \\frac{20000\\ VA}{1250\\ V} = 16\\ A$
    For the primary side: $S = V_1 \\times I_1$
    Rearranging for $I_1$: $I_1 = \\frac{S}{V_1} = \\frac{20000\\ VA}{500\\ V} = 40\\ A$
    Alternatively, using the current ratio: $I_1 = I_2 \\times \\frac{N_2}{N_1} = 16 \\times \\frac{1000}{400} = 40\\ A$

The secondary voltage is 1250 V, the secondary current is 16 A, and the primary current is 40 A.
`,
    },
    {
        name: 'Induction Motors',
        description: 'Learn about the most common type of AC motor, its construction, operation, and characteristics.',
        icon: <InductionMotorIcon />,
        explanationContent: `
# Induction Motors

## Introduction
The induction motor is an AC electric motor where the rotor current needed to produce torque is obtained by electromagnetic induction from the stator's magnetic field. It is the most widely used motor in industrial applications.

## Principle of Operation
When a three-phase AC supply is given to the stator winding, it produces a **Rotating Magnetic Field (RMF)**. The RMF rotates at synchronous speed ($N_s$). This field cuts the rotor conductors, inducing a current and creating a torque that makes the rotor turn in the same direction as the RMF.

## Slip
The rotor never rotates at synchronous speed. The difference is called **slip (s)**.
- **Synchronous Speed:** $N_s = \\frac{120f}{P}$
- **Slip (s):** $s = \\frac{N_s - N_r}{N_s}$
- **Rotor Speed:** $N_r = N_s (1 - s)$

## Practical Calculation Exercise
A 3-phase, 6-pole induction motor is connected to a 50 Hz supply. If the motor is running at a full-load speed of 960 RPM, calculate:
1. The synchronous speed ($N_s$).
2. The percentage slip at full load.
3. The frequency of the rotor current.

### Solution
1.  **Calculate Synchronous Speed ($N_s$):**
    Using the synchronous speed formula: $N_s = \\frac{120f}{P}$
    Given values: $f = 50\\ Hz$, $P = 6$ poles
    $N_s = \\frac{120 \\times 50}{6} = \\frac{6000}{6} = 1000\\ RPM$

2.  **Calculate Percentage Slip (%s):**
    Using the slip formula: $s = \\frac{N_s - N_r}{N_s}$
    Given values: $N_s = 1000\\ RPM$, $N_r = 960\\ RPM$
    $s = \\frac{1000 - 960}{1000} = \\frac{40}{1000} = 0.04$
    Percentage slip = $0.04 \\times 100 = 4\\%$

3.  **Calculate Rotor Frequency ($f_r$):**
    The frequency of the rotor current is given by $f_r = s \\times f$
    Given values: $s = 0.04$, $f = 50\\ Hz$
    $f_r = 0.04 \\times 50 = 2\\ Hz$

The synchronous speed is 1000 RPM, the slip is 4%, and the rotor current frequency is 2 Hz.
`,
    },
    {
        name: 'Synchronous Machines',
        description: 'Dive into synchronous generators (alternators) and motors, which run at a constant synchronous speed.',
        icon: <SynchronousMotorIcon />,
        explanationContent: `
# Synchronous Machines

## Introduction
A synchronous machine rotates at a constant speed, known as synchronous speed, in synchronism with the frequency of the supply. It can operate as a generator (alternator) or a motor.
- **Synchronous Speed:** $N_s = \\frac{120f}{P}$

## Principle of Operation
### As a Generator (Alternator)
A DC-excited rotor is driven by a prime mover. The rotor's magnetic field sweeps past stationary stator conductors, inducing a three-phase EMF.
### As a Motor
A three-phase AC supply to the stator creates a Rotating Magnetic Field (RMF). A DC-excited rotor's magnetic poles lock with the RMF's poles, causing it to rotate at synchronous speed. Synchronous motors are not self-starting.

## V-Curves
V-curves are plots of armature current ($I_a$) versus field current ($I_f$) for a synchronous motor at a constant load. By varying the field current, a synchronous motor can be made to operate at a lagging, unity, or leading power factor, making it ideal for power factor correction.

## Practical Calculation Exercise
A 3-phase, 20-pole synchronous generator is running at 300 RPM. It has 180 slots with 8 conductors per slot. The flux per pole is 0.05 Wb. The windings are star-connected. Calculate the frequency and the generated line-to-line EMF.

### Solution
1.  **Calculate Frequency (f):**
    Using the synchronous speed formula: $N_s = \\frac{120f}{P}$
    We can rearrange it to find $f$: $f = \\frac{N_s \\times P}{120}$
    Given values: $N_s = 300\\ RPM$, $P = 20$ poles
    $f = \\frac{300 \\times 20}{120} = \\frac{6000}{120} = 50\\ Hz$

2.  **Calculate Generated EMF per Phase ($E_{ph}$):**
    First, find the total number of conductors, $Z$:
    $Z = \\text{Number of slots} \\times \\text{Conductors per slot} = 180 \\times 8 = 1440$
    Number of turns per phase, $T_{ph}$: Since it's a 3-phase machine, the conductors are split into 3 phases. Each turn has 2 conductors.
    $T_{ph} = \\frac{Z}{3 \\times 2} = \\frac{1440}{6} = 240$
    The EMF equation for an alternator (per phase) is $E_{ph} = 4.44 \\times K_d \\times K_p \\times f \\times T_{ph} \\times \\phi$. Assuming distribution factor $K_d = 0.96$ and pitch factor $K_p = 1$ (common assumptions for initial calculations).
    $E_{ph} = 4.44 \\times 0.96 \\times 1 \\times 50 \\times 240 \\times 0.05 \\approx 2557\\ V$

3.  **Calculate Line-to-Line EMF ($E_L$):**
    For a star-connected winding: $E_L = \\sqrt{3} \\times E_{ph}$
    $E_L = \\sqrt{3} \\times 2557 \\approx 4429\\ V$ or 4.43 kV

The frequency is 50 Hz and the line-to-line EMF is approximately 4.43 kV.
`,
    },
    {
        name: 'Magnetic Circuits',
        description: 'Learn the fundamentals of magnetic circuits, analogous to electric circuits, which are core to all electrical machines.',
        icon: <MagneticCircuitIcon />,
        explanationContent: `
# Magnetic Circuits

## Introduction
A magnetic circuit is a closed path followed by magnetic flux. The laws of magnetic circuits are analogous to those of electric circuits. Understanding them is fundamental to analyzing transformers, motors, and generators.

## Key Quantities and Analogy
- **Magnetomotive Force (MMF):** $\\mathcal{F} = NI$. Analogous to EMF (Voltage).
- **Magnetic Flux ($\\phi$):** $\\phi = \\frac{\\mathcal{F}}{\\mathcal{R}}$. Analogous to Current.
- **Reluctance ($\\mathcal{R}$):** $\\mathcal{R} = \\frac{l}{\\mu A}$. Analogous to Resistance.

## Ohm's Law for Magnetic Circuits
$$ \\phi = \\frac{\\mathcal{F}}{\\mathcal{R}} $$
This means the flux is directly proportional to the MMF and inversely proportional to the reluctance.

## B-H Curve
The B-H curve shows the non-linear relationship between Flux Density ($B$) and Magnetic Field Intensity ($H$) in ferromagnetic materials. A key feature is **magnetic saturation**, where the material can no longer effectively increase its flux density, a crucial consideration in machine design.

## Practical Calculation Exercise
A toroidal iron core has a mean circumference of 40 cm and a cross-sectional area of 5 cm². A coil of 200 turns is wound uniformly around it. If the current in the coil is 2 A and the relative permeability of the iron is 800, calculate:
1. The Magnetomotive Force (MMF).
2. The reluctance of the core.
3. The total magnetic flux in the core.

### Solution
1.  **Calculate MMF ($\\mathcal{F}$):**
    Using the MMF formula: $\\mathcal{F} = N \\times I$
    Given values: $N = 200$ turns, $I = 2\\ A$
    $\\mathcal{F} = 200 \\times 2 = 400\\ \\text{Ampere-turns (AT)}$

2.  **Calculate Reluctance ($\\mathcal{R}$):**
    First, convert units to SI:
    Mean length $l = 40\\ cm = 0.4\\ m$
    Area $A = 5\\ cm^2 = 5 \\times 10^{-4}\\ m^2$
    Permeability of free space $\\mu_0 = 4\\pi \\times 10^{-7}\\ H/m$.
    Permeability of iron $\\mu = \\mu_r \\times \\mu_0 = 800 \\times 4\\pi \\times 10^{-7} \\approx 1.005 \\times 10^{-3}\\ H/m$.
    Using the reluctance formula: $\\mathcal{R} = \\frac{l}{\\mu A}$
    $\\mathcal{R} = \\frac{0.4}{(1.005 \\times 10^{-3}) \\times (5 \\times 10^{-4})} \\approx \\frac{0.4}{5.027 \\times 10^{-7}} \\approx 795,775\\ \\text{AT/Wb}$

3.  **Calculate Magnetic Flux ($\\phi$):**
    Using Ohm's law for magnetic circuits: $\\phi = \\frac{\\mathcal{F}}{\\mathcal{R}}$
    $\\phi = \\frac{400}{795775} \\approx 0.000502\\ Wb$ or 0.502 mWb.

The MMF is 400 AT, the reluctance is approximately 795.8 kAT/Wb, and the magnetic flux is 0.502 mWb.
`,
    },
];