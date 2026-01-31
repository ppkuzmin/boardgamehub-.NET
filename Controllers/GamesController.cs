using Microsoft.AspNetCore.Mvc;

namespace BoardGameHub.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GamesController : ControllerBase
{
    [HttpGet]
    public IActionResult GetGames()
    {
        var games = new[]
        {
            new {
                id = 1,
                slug = "dune-imperium",
                name = "Dune Imperium",
                description = "Стратегическа игра, която комбинира deck-building и worker placement в света на „Дюн“.",
                tags = new[] { "deck-building", "worker-placement", "sci-fi" },
                images = new[] { "images/dune_imperium_1.webp", "images/dune_imperium_2.webp" }
            },
            new {
                id = 2,
                slug = "carcassonne",
                name = "Carcassonne",
                description = "Класическа tile-laying игра, в която изграждаш градове, пътища и манастири.",
                tags = new[] { "tile-laying", "area-control", "family" },
                images = new[] { "images/Carcassonne_1.webp", "images/Carcassonne_2.webp" }
            },
            new {
                id = 3,
                slug = "slay-the-spire",
                name = "Slay the Spire",
                description = "Кооперативна deck-building игра, вдъхновена от дигиталната класика – изкачваш кула и подобряваш тестето.",
                tags = new[] { "deck-building", "co-op", "fantasy" },
                images = new[] { "images/slay_the_spire_1.webp", "images/slay_the_spire_2.webp" }
            },
            new {
                id = 4,
                slug = "catan",
                name = "Catan",
                description = "Класика за ресурси и търговия – строиш селища и пътища и стигаш до победни точки.",
                tags = new[] { "resource-management", "trading", "family", "eurogame" },
                images = new[] { "images/catan_1.webp", "images/catan_2.webp" }
            }
        };

        return Ok(games);
    }
}
