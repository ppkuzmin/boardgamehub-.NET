using System.Security.Claims;
using BoardGameHub.Data;
using BoardGameHub.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BoardGameHub.Controllers;

[ApiController]
public class ReviewsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ReviewsController(AppDbContext db) => _db = db;

    public record CreateReviewRequest(int GameId, int Rating, string Text);

    [HttpGet("api/games/{gameId:int}/reviews")]
    public async Task<IActionResult> GetReviews(int gameId)
    {
        var items = await _db.Reviews
            .Where(r => r.GameId == gameId)
            .OrderByDescending(r => r.CreatedAt)
            .Select(r => new {
                rating = r.Rating,
                text = r.Text,
                authorEmail = r.User!.Email,
                createdAt = r.CreatedAt.ToString("yyyy-MM-dd")
            })
            .ToListAsync();

        return Ok(items);
    }

    [Authorize]
    [HttpPost("api/reviews")]
    public async Task<IActionResult> PostReview([FromBody] CreateReviewRequest req)
    {
        if (req.Rating < 1 || req.Rating > 5 || string.IsNullOrWhiteSpace(req.Text))
            return BadRequest(new { message = "Невалидни данни за ревю." });

        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(userIdStr, out var userId))
            return Unauthorized(new { message = "Not authenticated" });

        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId);
        if (user is null)
            return Unauthorized(new { message = "Not authenticated" });

        var review = new Review
        {
            GameId = req.GameId,
            Rating = req.Rating,
            Text = req.Text.Trim(),
            UserId = user.Id
        };

        _db.Reviews.Add(review);
        await _db.SaveChangesAsync();

        return Ok(new { ok = true });
    }
}
