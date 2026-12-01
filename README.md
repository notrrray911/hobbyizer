# Hobbyizer

Hobbyizer is a small web app for the moment when you want to do something and cannot decide what. It suggests hobby ideas you can filter by time, budget, place, and difficulty, then save, vote on, or turn into today's challenge.

The interface is in Russian.

## Features

- **Idea generator.** Draw a random approved idea, or narrow the pool by time, budget, location, category, and difficulty.
- **Community catalog.** Browse every approved idea, grouped by category and sorted by votes.
- **Personal collection.** Bookmark ideas in the browser session and remove them later.
- **Voting.** Upvote an idea, or click again to take the vote back.
- **Daily challenge.** One idea is chosen for the current date, with a counter of people who marked it done.
- **Submit an idea.** New submissions stay hidden until they are approved.
- **Stats.** Totals for ideas and votes, ideas waiting for review, top categories, and the latest additions.

There is no user account. A session id in the browser ties a collection and a vote history to that browser.

## Stack

- Python 3
- Flask 3
- Flask-SQLAlchemy
- SQLite

## Project layout

```
hobbyizer/
├── app.py           # routes and request handlers
├── models.py        # Idea, DailyChallenge, UserIdea
├── database.py      # SQLAlchemy instance
├── init_db.py       # replace the catalog with the full starter set
├── requirements.txt
├── templates/       # pages
└── static/          # CSS and JavaScript
```

## Run it locally

```bash
python -m venv .venv
```

Windows:

```powershell
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

macOS and Linux:

```bash
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open [http://127.0.0.1:5001](http://127.0.0.1:5001).

The first launch creates `instance/hobby_ideas.db` and inserts two sample ideas if the table is empty.

To load the full starter catalog (this deletes existing ideas):

```bash
python init_db.py
```

Categories in that catalog: creativity, photography, cooking, outdoor activity, reading, nature, learning, crafts, music, and sport.

## Filters

| Filter | Values |
| --- | --- |
| Time | `short`, `medium`, `long` |
| Budget | `free`, `low`, `medium`, `high` |
| Location | `indoor`, `outdoor`, `both` |
| Difficulty | `easy`, `medium`, `hard` |

## Pages

| Path | What it does |
| --- | --- |
| `/` | Popular ideas |
| `/generate` | Filtered random idea |
| `/community` | Approved ideas by category |
| `/collection` | Saved ideas for this browser |
| `/challenge` | Today's challenge |
| `/add_idea` | Submit an idea for review |
| `/stats` | Site statistics |

## Author

Tim
