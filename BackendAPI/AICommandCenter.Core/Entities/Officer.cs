using System;

namespace AICommandCenter.Core.Entities
{
    public class Officer
    {
        public int Id { get; set; }
        public string BadgeId { get; set; }
        public string Name { get; set; }
        public string Rank { get; set; }
        public int AiEvaluationScore { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
