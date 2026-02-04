/**
 * Adds two numbers together
 * @param a - First number
 * @param b - Second number
 * @returns Sum of a and b
 */
export function add(a: number, b: number): number {
    return a + b;
}

/**
 * Safely calculates basic mathematical expressions
 * Only allows numbers and basic operators (+, -, *, /, %, parentheses)
 * @param input - Mathematical expression as string
 * @returns Result of the calculation
 * @throws Error if input contains invalid characters
 */
export function safeCalculator(input: string): number {
    // Validate input to prevent code injection
    const sanitized = input.replace(/\s/g, '');
    
    // Only allow numbers, basic operators, decimal points, and parentheses
    if (!/^[0-9+\-*/%().]+$/.test(sanitized)) {
        throw new Error('Invalid characters in expression. Only numbers and operators (+, -, *, /, %, parentheses) are allowed.');
    }
    
    // Check for balanced parentheses
    let balance = 0;
    for (const char of sanitized) {
        if (char === '(') balance++;
        if (char === ')') balance--;
        if (balance < 0) throw new Error('Unbalanced parentheses');
    }
    if (balance !== 0) throw new Error('Unbalanced parentheses');
    
    try {
        // Use Function constructor instead of eval (still safer with validation)
        const result = new Function(`return ${sanitized}`)();
        
        if (typeof result !== 'number' || !isFinite(result)) {
            throw new Error('Invalid calculation result');
        }
        
        return result;
    } catch (error) {
        throw new Error(`Calculation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
