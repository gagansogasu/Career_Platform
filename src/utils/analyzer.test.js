import { describe, it, expect } from 'vitest';
import { analyzeJD } from './analyzer';

describe('analyzeJD', () => {
    it('should extract basic skills from JD text', () => {
        const jdText = "We are looking for a React and Node.js developer with SQL knowledge.";
        const result = analyzeJD("TestCompany", "Developer", jdText);

        expect(result.extractedSkills.web).toContain("React");
        expect(result.extractedSkills.web).toContain("Node.js");
        expect(result.extractedSkills.data).toContain("SQL");
    });

    it('should handle special characters in skills (e.g., C++, C#)', () => {
        const jdText = "Experience in C++, C# and Java is required.";
        const result = analyzeJD("TestCompany", "Developer", jdText);

        expect(result.extractedSkills.languages).toContain("Java");
        // These are the edge cases I suspect might fail or be flaky
        expect(result.extractedSkills.languages).toContain("C++");
        expect(result.extractedSkills.languages).toContain("C#");
    });

    it('should calculate base score correctly', () => {
        const jdText = "React developer needed.";
        const result = analyzeJD("MyCompany", "Dev", jdText);

        // Base score logic: 35 start
        // +5 per category (Web category found for React) -> 35 + 5 = 40
        // +10 for company name -> 50
        // +10 for role -> 60
        // JD length < 800 -> no bonus
        // Total expected: 60
        expect(result.baseScore).toBeGreaterThanOrEqual(60);
    });

    it('should handle empty JD text gracefully', () => {
        const result = analyzeJD("", "", "");
        expect(result.baseScore).toBeDefined();
        expect(result.extractedSkills.other).toBeDefined();
    });

    it('should identify enterprise companies', () => {
        const result = analyzeJD("Google", "SDE", "Java required");
        expect(result.companyIntel.type).toBe("enterprise");
    });

    it('should identify startup companies', () => {
        const result = analyzeJD("RandomStartup", "SDE", "Java required");
        expect(result.companyIntel.type).toBe("startup");
    });
});
