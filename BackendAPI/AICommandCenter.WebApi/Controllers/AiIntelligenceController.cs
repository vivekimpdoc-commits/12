using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using AICommandCenter.Application.Interfaces.AI;

namespace AICommandCenter.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AiIntelligenceController : ControllerBase
    {
        private readonly IAiIntelligenceService _aiService;

        public AiIntelligenceController(IAiIntelligenceService aiService)
        {
            _aiService = aiService;
        }

        [HttpGet("{caseId}/score")]
        public async Task<IActionResult> GetAiScore(int caseId, [FromQuery] string caseDetails)
        {
            var result = await _aiService.CalculateAiScoreAsync(caseId, caseDetails);
            return Ok(result);
        }

        [HttpGet("semantic-search")]
        public async Task<IActionResult> SemanticSearch([FromQuery] string query, [FromQuery] int topK = 5)
        {
            if (string.IsNullOrWhiteSpace(query))
                return BadRequest("Search query cannot be empty.");

            var similarCases = await _aiService.GetSemanticSimilarCasesAsync(query, topK);
            return Ok(similarCases);
        }

        [HttpPost("{caseId}/recommendations")]
        public async Task<IActionResult> GenerateRecommendations(int caseId, [FromBody] string currentEvidence)
        {
            var recommendation = await _aiService.GenerateRecommendationsAsync(caseId, currentEvidence);
            return Ok(new { Recommendation = recommendation });
        }
    }
}
