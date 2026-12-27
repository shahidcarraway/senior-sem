/*
 * THE MORAL MAZE — COMMUNITY OUTCOME TRACKER
 *
 * 1. Create a Supabase project.
 * 2. Run supabase-setup.sql in the Supabase SQL Editor.
 * 3. Paste your Project URL and anon/public key below.
 *
 * The anon/public key is designed to be used in browser code.
 * NEVER paste a Supabase service_role key into this file.
 */

const SUPABASE_URL = "https://cmndyffrfowkpdlcxpya.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNtbmR5ZmZyZm93a3BkbGN4cHlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzOTY5ODAsImV4cCI6MjExMzk3Mjk4MH0.QisotWMMNEYdyYWWGwco54RnfAAoRDTgU5MSLTTHVe8";

const MORAL_MAZE_SCENARIOS = {
    1: "THE EARTHQUAKE",
    2: "THE JUDGMENT",
    3: "THE FIRE"
};

let moralMazeSupabase = null;
let moralMazeResultsChannel = null;

function isSupabaseConfigured() {
    return (
        SUPABASE_URL.startsWith("https://") &&
        !SUPABASE_URL.includes("PASTE_") &&
        SUPABASE_ANON_KEY.length > 20 &&
        !SUPABASE_ANON_KEY.includes("PASTE_")
    );
}

function getMoralMazeVisitorId() {
    const storageKey = "moralMazeVisitorId";
    let visitorId = localStorage.getItem(storageKey);

    if (!visitorId) {
        visitorId = crypto.randomUUID
            ? crypto.randomUUID()
            : "xxxxxxxxyxxx4xxxyxxxyxxxxxxxxxxx".replace(/[xy]/g, character => {
                const random = Math.random() * 16 | 0;
                const value = character === "x" ? random : (random & 0x3 | 0x8);
                return value.toString(16);
            });

        localStorage.setItem(storageKey, visitorId);
    }

    return visitorId;
}

function initializeMoralMazeSupabase() {
    if (!isSupabaseConfigured()) {
        const status = document.getElementById("resultsStatus");
        if (status) {
            status.textContent = "The live tracker is not connected yet. Add your Supabase project details to voting.js.";
        }
        return;
    }

    if (!window.supabase || !window.supabase.createClient) {
        console.error("Supabase client library did not load.");
        return;
    }

    moralMazeSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );

    // Listen for new votes and refresh the displayed totals.
    moralMazeResultsChannel = moralMazeSupabase
        .channel("moral-maze-live-outcomes")
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "moral_maze_votes"
            },
            () => loadCommunityResults()
        )
        .subscribe();
}

/*
 * A visitor's final ending is recorded once per scenario in this browser.
 * The database also enforces one vote per visitor ID per scenario.
 */
async function recordOutcomeVote(scenarioId, outcomeTitle) {
    const status = document.getElementById("voteStatus");

    if (!moralMazeSupabase) {
        if (status) {
            status.textContent = "Your ending is shown above. Community voting will be available once the tracker is connected.";
        }
        return;
    }

    const localVoteKey = `moralMazeVotedScenario${scenarioId}`;

    if (localStorage.getItem(localVoteKey)) {
        if (status) {
            status.textContent = "Your outcome has already been counted for this scenario on this device.";
        }
        return;
    }

    if (status) status.textContent = "Submitting your outcome...";

    try {
        const { data, error } = await moralMazeSupabase.rpc(
            "submit_moral_maze_vote",
            {
                p_scenario_id: scenarioId,
                p_outcome_title: outcomeTitle,
                p_visitor_id: getMoralMazeVisitorId()
            }
        );

        if (error) throw error;

        localStorage.setItem(localVoteKey, "true");

        if (status) {
            status.textContent = data
                ? "Your outcome has been added to the community results."
                : "Your outcome was already counted for this scenario.";
        }

        await loadCommunityResults();
    } catch (error) {
        console.error("Could not submit outcome:", error);
        if (status) {
            status.textContent = "We couldn't submit your outcome. Please check your connection and try again.";
        }
    }
}

async function loadCommunityResults() {
    const grid = document.getElementById("resultsGrid");
    const status = document.getElementById("resultsStatus");

    if (!grid || !status) return;

    if (!moralMazeSupabase) {
        status.textContent = "Connect Supabase to display live community outcomes.";
        return;
    }

    status.textContent = "Updating community results...";

    try {
        const { data, error } = await moralMazeSupabase.rpc(
            "get_moral_maze_results"
        );

        if (error) throw error;

        renderCommunityResults(data || []);
        const totalVotes = (data || []).reduce(
            (sum, item) => sum + Number(item.vote_count),
            0
        );
        status.textContent = `${totalVotes} total completed scenario${totalVotes === 1 ? "" : "s"} recorded. Results update automatically when new votes arrive.`;
    } catch (error) {
        console.error("Could not load community results:", error);
        status.textContent = "Unable to load results right now. Check your Supabase setup.";
    }
}

function renderCommunityResults(rows) {
    const grid = document.getElementById("resultsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    Object.entries(MORAL_MAZE_SCENARIOS).forEach(([scenarioId, scenarioName]) => {
        const scenarioRows = rows
            .filter(row => Number(row.scenario_id) === Number(scenarioId))
            .sort((a, b) => Number(b.vote_count) - Number(a.vote_count));

        const total = scenarioRows.reduce(
            (sum, row) => sum + Number(row.vote_count),
            0
        );

        const card = document.createElement("article");
        card.className = "result-card";

        const heading = document.createElement("h2");
        heading.textContent = scenarioName;
        card.appendChild(heading);

        const totalLine = document.createElement("p");
        totalLine.className = "result-total";
        totalLine.textContent = `${total} completed ${total === 1 ? "play" : "plays"}`;
        card.appendChild(totalLine);

        if (scenarioRows.length === 0) {
            const empty = document.createElement("p");
            empty.className = "result-empty";
            empty.textContent = "No completed outcomes yet. Be the first to finish this scenario.";
            card.appendChild(empty);
        } else {
            scenarioRows.forEach(row => {
                const count = Number(row.vote_count);
                const percentage = total ? (count / total) * 100 : 0;

                const wrapper = document.createElement("div");
                wrapper.className = "result-row";

                const labelLine = document.createElement("div");
                labelLine.className = "result-label-line";

                const label = document.createElement("span");
                label.className = "result-label";
                label.textContent = row.outcome_title;

                const percent = document.createElement("span");
                percent.className = "result-percent";
                percent.textContent = `${percentage.toFixed(1)}%`;

                labelLine.append(label, percent);

                const track = document.createElement("div");
                track.className = "result-track";

                const fill = document.createElement("div");
                fill.className = "result-fill";
                fill.style.width = `${percentage}%`;
                track.appendChild(fill);

                const countLine = document.createElement("p");
                countLine.className = "result-total";
                countLine.textContent = `${count} ${count === 1 ? "vote" : "votes"}`;

                wrapper.append(labelLine, track, countLine);
                card.appendChild(wrapper);
            });
        }

        grid.appendChild(card);
    });
}

function showCommunityResults() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("game").style.display = "none";
    document.getElementById("ending").style.display = "none";
    document.getElementById("results").style.display = "block";
    loadCommunityResults();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function hideCommunityResults() {
    document.getElementById("results").style.display = "none";
    document.getElementById("welcome").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", initializeMoralMazeSupabase);
