namespace AICommandCenter.Application.Models.AI
{
    public class AiScoreResult
    {
        public int AiQualityScore { get; set; }
        public decimal AcquittalRiskPercentage { get; set; }
        public decimal DelayProbability { get; set; }
        public string PrimaryRiskFactor { get; set; }
    }

    public class SimilarCaseResult
    {
        public string FIRNumber { get; set; }
        public decimal SimilarityScore { get; set; }
        public string MatchedModusOperandi { get; set; }
        public string Outcome { get; set; }
    }
}
