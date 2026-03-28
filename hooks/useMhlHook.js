
import { useEffect, useState } from "react"


export default function useMhlHook({ templateId, pVisitId, orgId, draftStatus, orgs }) {

    async function splitSection2() {
        const pages = document.querySelectorAll(`.page${templateId}`)
        for (let j = 0; j < pages.length; j++) {
            const page = pages[j]
            const section2 = page.querySelector("tbody")

            if (section2.clientHeight !== 0) {
                const sections = Math.ceil(section2?.clientHeight / 650);
                const itemsPerPage = [];
                if (section2?.clientHeight > 650) {
                    const eee = section2.querySelectorAll("tr")
                    let currentPage = [];
                    let currentPageHeight = 0;
                    eee.forEach((item, index) => {
                        const itemHeight = item?.clientHeight;

                        if (itemHeight.clientHeight > 32) {
                            if (currentPageHeight + itemHeight <= 650) {
                                currentPage.push({ item: item, order: index + 1 });
                                currentPageHeight += itemHeight;
                            } else {
                                currentPage.sort((a, b) => a.order - b.order);
                                itemsPerPage.push(currentPage);
                                currentPage = [{ item: item, order: index + 1 }];
                                currentPageHeight = itemHeight;
                            }
                        }
                    });
                    itemsPerPage.push(currentPage);

                    for (let i = 0; i < sections; i++) {
                        const section = document.createElement("div");
                        const topContent = document.createElement("div");
                        const watermark = document.createElement("div");
                        watermark.id = "watermark"
                        const table = document.createElement("table");
                        table.className = "table w-100 table-borderless "
                        const thead = document.createElement("thead");
                        const tbody = document.createElement("tbody")
                        table.style.fontSize = "13px"
                        thead.className = page.querySelector(`.heading4`) && i == 0 ? "" : "table-group-divider"
                        section.appendChild(topContent)
                        topContent.appendChild(watermark)
                        topContent.appendChild(document.getElementById("header-text").cloneNode(true))
                        if (page.querySelector(`.heading4`) && i == 0) {
                            topContent.appendChild(page.querySelector(`.heading4`).cloneNode(true))
                        }
                        // if (templateId == "144") section.appendChild(document.getElementById("nablaccredited").cloneNode(true))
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
                        section.style.padding = "16px 24px 32px 24px"
                        section.style.width = `210mm`;
                        // section.style.backgroundImage = `url(${imagePath})`
                        if (i === 0) { page.parentNode.insertBefore(section, page.nextSibling) }
                        else {
                            document.getElementById(`page${j}${i - 1}`).parentNode.insertBefore(section, document.getElementById(`page${j}${i - 1}`).nextSibling)
                        }
                        section.className = `position-relative page${templateId} mhl d-flex flex-column justify-content-between bg-white text-dark page-break `
                        itemsPerPage[i]?.forEach((row, index) => {
                            tbody.appendChild(row.item);
                        });
                        section.appendChild(page.querySelector(".footer").cloneNode(true))
                    }

                    page.classList.add("d-none")
                    page.classList.remove("page")
                    page.classList.remove("page-break")


                }


            } else {
                page.remove()
            }
        }

    };

    const handleImage = (image) => {
        const pages = document.querySelectorAll(".page")
        pages.forEach((page, index) => {
            page.style.backgroundImage = image
            if (index === pages.length - 1) {
                const end = page.querySelector("#endofreport")
                if (end && end.innerHTML === "") {
                    end.innerHTML = "---- End Of Report ----"
                }
            }
        })
    }

    const handleDraft = () => {

        const pages = document.querySelectorAll(".mhl")
        pages.forEach((page, index) => {
            let watermark = page.querySelector("#watermark")
            if (watermark) {
                watermark.textContent = "Draft";
                watermark.style.position = "absolute";
                watermark.style.top = "40%";
                watermark.style.left = "40%";
                watermark.style.transform = "translate(-50%, -50%) rotate(-45deg)";
                watermark.style.color = "rgba(0, 0, 0, 0.2)";
                watermark.style.fontSize = "150px";
                watermark.style.fontWeight = "bolder";
                watermark.style.pointerEvents = "none";
                watermark.style.zIndex = 0;
                watermark.style.letterSpacing = "10px"
            }
        })

    }
    const removeDraft = () => {
        let watermark = document.querySelectorAll("#watermark")
        watermark.forEach(mark => {
            if (mark) mark.remove()
        })
    }

    const [hasSplitSectionBeenCalled, setHasSplitSectionBeenCalled] = useState(0);
    useEffect(() => {
        if (hasSplitSectionBeenCalled < 7) {
            splitSection2();
            setHasSplitSectionBeenCalled(value => value + 1);
        }
        return () => {

        }
    }, [hasSplitSectionBeenCalled]);

    return { splitSection2, removeDraft, handleDraft, handleImage }
}