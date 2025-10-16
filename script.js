const outputArea = document.getElementById("output-area");
const outputButton = document.getElementById("output-button");

const examineArea = document.getElementById("examine-area");
const examineButton = document.getElementById("examine-button");
const examineSearch = document.getElementById("examine-search");

const api_key = "live_IjLSHtxJVp2VHOQh51OtudgSupfCQqRSCzFUCfoKFDlKLtjsIjm3IHu2oSF4w7fy";

const fetchCats = async () => {
    outputArea.innerHTML = "Fetching cats...";

    try {
        // ##### FETCH CATS #####
        const response = await fetch(
            `https://api.thecatapi.com/v1/images/search?api_key=${api_key}&limit=20&has_breeds=1`
        );
        const data = await response.json();
        const cats = data;
        console.log(cats);

        // ##### MAKE TABLE #####
        outputArea.innerText = "Constructing table...";

        let table = `<table>
    `;

        table += `      <tr>
                            <th>Cat</th>
                            <th>Breed <code>[ID]</code></th>
                            <th>Lifespan</th>
                            <th>Affection Level</th>
                        </tr>
    `;

        cats.forEach((cat) => {
            table += `  <tr>
                            <td><img src="${cat.url}" alt="picture of ${cat.breeds[0].name}"></td>
                            <td>${cat.breeds[0].name} <code>[${cat.breeds[0].id}]</code></td>
                            <td>${cat.breeds[0].life_span} years</td>
                            <td>${cat.breeds[0].affection_level}/5 💗</td>
                        </tr>
    `;
        });

        table += `</table>
    `;

        outputArea.innerHTML = table;
    } catch (error) {
        outputArea.innerHTML = "Something went wrong. Please try again.";
    }
};

outputButton.onclick = fetchCats;

const fetchBreed = async () => {
    examineArea.innerHTML = "Fetching breed info...";

    // ##### FETCH CATS #####
    try {
        const breed_id = examineSearch.value;

        const response = await fetch(
            `https://api.thecatapi.com/v1/images/search?limit=1&breed_ids=${breed_id}&api_key=${api_key}`
        );
        const data = await response.json();
        console.log(data);
        const breed = data[0].breeds[0];
        const image = data[0].url;

        // ##### DISPLAY OUTPUT #####
        let img = `<img src="${image}" alt="${breed.name}"/>`;
        let name = `<h1>${breed.name} [<code>${breed.id}</code>]</h1>`;
        let lifespan = `<p>${breed.life_span} years</p>`;
        let description = `<p>${breed.description}</p>`;
        let wikipedia = `<p class="learn-more">Learn more: <a href="${breed.wikipedia_url}" target="_blank">${breed.name} on WikiPedia</a>`;

        examineArea.innerHTML = `${img}
                            ${name}
                            ${lifespan}
                            <br>
                            ${description}
                            <br>
                            ${wikipedia}
    `;
    } catch (error) {
        examineArea.innerHTML = "ID not recognized. Please try again.";
    }
};

examineButton.onclick = fetchBreed;
