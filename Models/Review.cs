namespace BoardGameHub.Models;

public class Review
{
    public int Id { get; set; }
    public int GameId { get; set; }

    public int Rating { get; set; } // 1-5
    public string Text { get; set; } = "";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int UserId { get; set; }
    public AppUser? User { get; set; }
}
