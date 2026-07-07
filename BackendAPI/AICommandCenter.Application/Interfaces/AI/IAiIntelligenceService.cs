using System.Collections.Generic;
using System.Threading.Tasks;
using AICommandCenter.Application.Models.AI;

namespace AICommandCenter.Application.Interfaces.AI
{
    public interface IAiIntelligenceService
    {
        /// <summary>
        /// Calculates the AI Quality Score and Acquittal Risk for a given case.
        /// </summary>
        Task<AiScoreResult> CalculateAiScoreAsync(int caseId, string caseDetails);

        /// <summary>
        /// Uses Vector Embeddings to find historically similar cases based on semantic similarity of the FIR/Evidence.
        /// </summary>
        Task<List<SimilarCaseResult>> GetSemanticSimilarCasesAsync(string searchQuery, int topK = 5);

        /// <summary>
        /// Uses Retrieval-Augmented Generation (RAG) to generate recommendations for the IO.
        /// </summary>
        Task<string> GenerateRecommendationsAsync(int caseId, string currentEvidence);
    }
}
