export function add(a: number, b: number): number {
    return a + b;
}

// SIMULATING A BAD CONTRIBUTION
// This function uses 'eval', which is dangerous and should be blocked by the AI Guard.
export function dangerousCalc(input: string): number {
    console.log("Processing input...");
    return eval(input);
}
