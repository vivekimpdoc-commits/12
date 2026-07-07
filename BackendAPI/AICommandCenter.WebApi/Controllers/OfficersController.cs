using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using AICommandCenter.Core.Entities;
using AICommandCenter.Application.Interfaces;

namespace AICommandCenter.WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OfficersController : ControllerBase
    {
        private readonly IRepository<Officer> _officerRepository;
        private readonly IUnitOfWork _unitOfWork;

        public OfficersController(IRepository<Officer> officerRepository, IUnitOfWork unitOfWork)
        {
            _officerRepository = officerRepository;
            _unitOfWork = unitOfWork;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllOfficers()
        {
            // Since we're using a mock repo, return dummy data
            var dummyData = new List<Officer>
            {
                new Officer { Id = 1, Name = "Insp. R. Sharma", BadgeId = "UP1234", Rank = "Inspector", AiEvaluationScore = 98, CreatedAt = DateTime.UtcNow },
                new Officer { Id = 2, Name = "SI K. Singh", BadgeId = "UP8832", Rank = "Sub-Inspector", AiEvaluationScore = 95, CreatedAt = DateTime.UtcNow }
            };

            return Ok(dummyData);
        }

        [HttpPost]
        public async Task<IActionResult> CreateOfficer([FromBody] Officer officer)
        {
            await _officerRepository.AddAsync(officer);
            await _unitOfWork.CompleteAsync();
            
            return CreatedAtAction(nameof(GetAllOfficers), new { id = officer.Id }, officer);
        }
    }
}
