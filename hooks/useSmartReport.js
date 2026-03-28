

export default function useSmartReport() {

    function splitSection() {
        const page = document.querySelector(".page")
        if (page) {
            const sections = Math.ceil(section2?.clientHeight / 650);
            const itemsPerPage = [];
            if (section2?.clientHeight > 650) {
                const eee = section2.querySelectorAll(".tr")
                let currentPage = [];
                let currentPageHeight = 0;

                eee.forEach((item, index) => {
                    const itemHeight = item?.clientHeight;
                    if (currentPageHeight + itemHeight <= 650) {
                        currentPage.push({ item: item, order: index + 1 });
                        currentPageHeight += itemHeight;
                    } else {
                        currentPage.sort((a, b) => a.order - b.order);
                        itemsPerPage.push(currentPage);
                        currentPage = [{ item: item, order: index + 1 }];
                        currentPageHeight = itemHeight;
                    }
                });
                itemsPerPage.push(currentPage);
                for (let i = 0; i < sections; i++) {
                    const section = document.createElement("div");
                    const topContent = document.createElement("div");
                    const table = document.createElement("table");
                    table.className = "table w-100 table-borderless "
                    const thead = document.createElement("thead");
                    const tbody = document.createElement("tbody")
                    table.style.fontSize = "14px"
                    thead.className = "table-group-divider"
                    section.appendChild(topContent)
                    topContent.appendChild(document.getElementById("header-text").cloneNode(true))
                    topContent.appendChild(table)
                    table.appendChild(thead)
                    table.appendChild(tbody)
                    let headers = ["Investigation", "Observed value", "Units", "Biological Reference Interval"]
                    const tableRow = document.createElement("tr");
                    headers.forEach((headerText, index) => {
                        const th = document.createElement("th");
                        th.textContent = headerText;
                        th.className = "py-1 text-decoration-underline"
                        if (index === 0) th.style.width = "35%"
                        if (index === 1) th.style.width = "20%"
                        if (index === 2) th.style.width = "15%"
                        if (index === 3) th.style.width = "30%"
                        tableRow.appendChild(th);
                    });
                    thead.appendChild(tableRow);
                    section.id = `page${j}${i}`;
                    section.style.height = `297mm`;
                    section.style.padding = "16px 24px"
                    section.style.width = `210mm`;
                    section.style.backgroundImage = `url(${imagePath})`
                    if (i === 0) { page.parentNode.insertBefore(section, page.nextSibling) }
                    else {
                        document.getElementById(`page${j}${i - 1}`).parentNode.insertBefore(section, document.getElementById(`page${j}${i - 1}`).nextSibling)
                    }
                    section.className = "position-relative page d-flex flex-column justify-content-between bg-white page-break "
                    itemsPerPage[i]?.forEach((row, index) => {
                        tbody.appendChild(row.item);

                        if (itemsPerPage[i].length - 1 === index) {
                            const row = document.createElement("tr");
                            const td = document.createElement("td");
                            td.colSpan = "5"
                            const division = document.createElement("div")
                            division.className = "d-flex justify-content-center fs-6 fw-bolder"
                            td.appendChild(division)
                            division.id = "endofreport"
                            row.appendChild(td)
                            tbody.appendChild(row)
                            allPages[j].appendChild(document.getElementById("footer").cloneNode(true))

                        }
                    });
                }

                page.classList.add("d-none")
                page.classList.remove("page")
                page.classList.remove("page-break")
            }
        }
    };

    return {}
}