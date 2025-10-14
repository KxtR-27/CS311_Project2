const outputArea = document.getElementById("output-area");
const outputButton = document.getElementById("output-button");

const fetchCats = async () => {
    // ##### FETCH CATS #####
    outputArea.innerText = "Fetching cats...";

    const response = await fetch(
        "https://api.thecatapi.com/v1/images/search?api_key=live_IjLSHtxJVp2VHOQh51OtudgSupfCQqRSCzFUCfoKFDlKLtjsIjm3IHu2oSF4w7fy&limit=20&has_breeds=1"
    );
    const data = await response.json();
    const cats = data;
    console.log(cats);

    // ##### MAKE TABLE #####
    outputArea.innerText = "Constructing table...";

    let table = `<table>
    `;

    table += `          <tr>
                            <th>Cat</th>
                            <th>Breed <code>[ID]</code></th>
                            <th>Lifespan</th>
                            <th>Affection Level</th>
                        </tr>
    `;

    cats.forEach((cat) => {
        table += `      <tr>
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
};

const constructTableOf = (cats) => {
    outputArea.innerText = "Constructing table...";

    let table = `<table>
    `;

    table += `          <tr>
                            <th>Cat</th>
                            <th>Breed</th>
                            <th>Lifespan</th>
                            <th>Affection Level</th>
                        </tr>
        `;

    cats.array.forEach((cat) => {
        table += `      <tr>
                            <td><img src="${cat.url}" alt="picture of ${cat.breeds[0].name}"></td>
                            <td>${cat.breeds[0].name}</td>
                            <td>${cat.breeds[0].life_span} years</td>
                            <td>${cat.breeds[0].affection_level}/5</td>
                        </tr>
    `;
    });

    table += `</table>
    `;

    return table;
};

const on_button_click = () => {
    let cats = fetchCats();
    let table = constructTableOf(cats);

    outputArea.innerHTML = table;
};

outputButton.addEventListener("click", fetchCats);
