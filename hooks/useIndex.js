import { useEffect, useState } from "react"


export default function useIndex({ commonElements, pendingList, status, bytes }) {


    async function splitSection2() {
        let panelList = [63, 64, 66, 73, 74, 75, 76, 94, 95]
        const pages = document.querySelectorAll(`.mhl`)
        handleEmptyPages()
        for (let j = 0; j < pages.length; j++) {
            const page = pages[j]
            if (!page.className.includes("created")) {
                let pageHeader = document.createElement("tr")
                let abnormalHeader = page.querySelector(".abnormal-header")
                let abnormalHeading = page.querySelector(".abnormal-heading")
                let abnormalBorder = page.querySelector(".abnormal-border")
                let normalHeader = page.querySelector(".normal-header")
                if (page.querySelector(".heading")) {
                    pageHeader = page.querySelector(".heading")
                }
                const headerHeight = page.querySelector(".header-text") ? page.querySelector(".header-text").clientHeight : 176
                const footerHeight = page.querySelector("#footer") ? page.querySelector("#footer").clientHeight : 170
                // const bodyHeight = 1098 - (headerHeight + footerHeight) - 50
                const bodyHeight = 695
                const section2 = page.querySelector("tbody")
                let pageId = page.className.split(" ").filter(t => t.startsWith("page"))[0]
                if (section2 && section2.clientHeight > 10) {
                    const sections = Math.ceil(section2?.clientHeight / bodyHeight);

                    const itemsPerPage = [];
                    if (section2?.clientHeight > bodyHeight) {
                        const eee = section2.querySelectorAll("tr")
                        let ne = Array.from(eee).filter(tr => !tr.closest("table table"));
                        let currentPage = [];
                        let currentPageHeight = 0;
                        ne.forEach((item, index) => {
                            const itemHeight = item?.clientHeight;
                            if (itemHeight > 10) {
                                if (currentPageHeight + itemHeight <= bodyHeight) {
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
                        let splitedPages = []
                        for (let i = 0; i < itemsPerPage.length; i++) {
                            const section = document.createElement("div");
                            const topContent = document.createElement("div");
                            const watermark = page.querySelector("#watermark");
                            const table = document.createElement("table");
                            table.className = "table w-100 table-borderless position-relative"
                            const thead = document.createElement("thead");
                            const tbody = document.createElement("tbody")
                            table.style.fontSize = "13px"
                            thead.className = page.querySelector(".heading4") && i == 0 ? "" : ""
                            section.appendChild(topContent)
                            watermark && topContent.appendChild(watermark.cloneNode(true))
                            topContent.appendChild(document.getElementById("header-text").cloneNode(true))
                            topContent.appendChild(table)
                            if (!commonElements.some(element => panelList.includes(element))) {
                                table.appendChild(page.querySelector(`thead`).cloneNode(true));
                                if (i != 0) {
                                    pageHeader && tbody.appendChild(pageHeader.cloneNode(true))
                                }

                            } else {
                                let th = page.querySelector(`thead`).cloneNode(true)
                                table.appendChild(th);
                                let histoBg = page.querySelector(`.histo-background`)
                                histoBg && tbody.appendChild(histoBg.cloneNode(true))
                            }

                            table.appendChild(tbody)
                            section.id = `${pageId}${j}${i}`;
                            section.style.height = `297mm`;
                            section.style.padding = "8px"
                            section.style.width = `210mm`;
                            section.style.pageBreakAfter = "always"
                            section.style.backgroundImage = page.style.backgroundImage
                            section.className = `${page.className} created`

                            itemsPerPage[i]?.forEach((row, index) => {
                                tbody.appendChild(row.item);
                            });
                            section.appendChild(page.querySelector(".footer").cloneNode(true))
                            let abnormalBorderSection = section.querySelector(".abnormal-border")
                            if (pageId == "page139") {
                                if (pageId == "page139" && i != 0) {
                                    let abnormalContent = section.querySelector(".abnormal-content")
                                    if (abnormalContent && abnormalHeader && abnormalHeading) {
                                        abnormalContent.parentNode.insertBefore(abnormalHeader.cloneNode(true), abnormalContent.previousSibling)
                                        abnormalContent.parentNode.insertBefore(abnormalHeading.cloneNode(true), abnormalContent.previousSibling)
                                    }
                                    if (abnormalContent && !abnormalBorderSection) {
                                        tbody.appendChild(abnormalBorder.cloneNode(true))
                                    }
                                    // let normalContent = section.querySelector(".normal-content")
                                    // let normalHeaderSection = section.querySelector(".normal-header")
                                    // if (!normalHeaderSection) {
                                    //     normalContent.parentNode.insertBefore(normalHeader.cloneNode(true), normalContent.previousSibling)
                                    // }

                                } else {
                                    !abnormalBorderSection && tbody.appendChild(abnormalBorder.cloneNode(true))
                                }
                            }
                            splitedPages.push({ page: section, order: i + 1 })


                        }
                        let lastInsertedElement = page;
                        splitedPages.forEach(p => {
                            lastInsertedElement.parentNode.insertBefore(p.page, lastInsertedElement.nextSibling);
                            lastInsertedElement = p.page;
                        });

                        page.remove()
                    }
                } else {
                    page.remove()
                }
            }

        }

    };

    const handlePageNumber = () => {
        const allPages = document.querySelectorAll(`.mhl`)
        for (let j = 0; j < allPages.length; j++) {
            const tbody = allPages[j].querySelector("tbody")
            if (tbody && tbody.clientHeight !== 0) {

            } else {
                allPages[j].remove()
            }
        }
        for (let j = 0; j < allPages.length; j++) {
            const tbody = allPages[j].querySelector("tbody")
            if (tbody && tbody.clientHeight !== 0) {
                let footer = allPages[j].querySelector("#footer")
                if (footer) {
                    let pageNumberExsit = footer.querySelector("#pageNumber")
                    pageNumberExsit.innerHTML = `Page ${j + 1} of ${allPages.length}`
                } else {
                    allPages[j].appendChild(document.getElementById("footer").cloneNode(true))
                }
                const headerHeight = allPages[j].querySelector(".header-text") && allPages[j].querySelector(".header-text").clientHeight
                const footerHeight = allPages[j].querySelector("#footer") && allPages[j].querySelector("#footer").clientHeight
                const bodyHeight = 1098 - (headerHeight + footerHeight) - 50
                if (j == allPages.length - 1) {
                    let panel = [63, 64, 66, 73, 74, 75, 76]
                    let pageId = allPages[j].className.split(" ").filter(t => t.startsWith("page"))[0].match(/\d+/)[0]
                    const mainPage = document.querySelector(".pages")
                    if (tbody) {
                        const pendingList = mainPage.querySelector("#pending-list")
                        const pendingListPanel = mainPage.querySelector("#pending-list-panel")
                        let pendingListHeight = 0;
                        if (pendingList || pendingListPanel) {
                            pendingListHeight = pendingList.clientHeight > 0 ? pendingList : pendingListPanel.clientHeight > 0 ? pendingListPanel : 0;
                        }
                        console.log(tbody.clientHeight + pendingListHeight < bodyHeight, tbody.clientHeight, pendingListHeight, bodyHeight);

                        if ((tbody.clientHeight + pendingListHeight) > bodyHeight) {

                            if (panel.includes(parseInt(pageId))) {
                                if (mainPage.querySelector("#pending-list-panel")) {
                                    tbody.appendChild(mainPage.querySelector("#pending-list-panel"))
                                    mainPage.querySelector("#pending-list-panel").className = ""
                                }
                            } else {
                                if (mainPage.querySelector("#pending-list")) {
                                    tbody.appendChild(mainPage.querySelector("#pending-list"))
                                    mainPage.querySelector("#pending-list").className = ""
                                }
                            }
                        }
                        else {
                            let nextPage = allPages[j].cloneNode(true)
                            nextPage.querySelector("tbody").remove()
                            let exTable = nextPage.querySelector("table")
                            let newTableBody = document.createElement("tbody")
                            exTable.appendChild(newTableBody)
                            if (panel.includes(parseInt(pageId))) {
                                if (mainPage.querySelector("#pending-list-panel")) {
                                    newTableBody.appendChild(mainPage.querySelector("#pending-list-panel"))
                                    newTableBody.querySelector("#pending-list-panel").className = ""
                                }
                            } else {
                                if (mainPage.querySelector("#pending-list")) {
                                    newTableBody.appendChild(mainPage.querySelector("#pending-list"))
                                    newTableBody.querySelector("#pending-list").className = ""
                                }
                            }

                            if (newTableBody.clientHeight != 0) {
                                allPages[j].parentNode.insertBefore(nextPage, allPages[j].nextSibling);
                            }
                        }
                    }
                }
            } else {
                allPages[j].remove()
            }
        }

    }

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
    const handleEmptyPages = () => {
        const pages = document.querySelectorAll(".mhl")
        pages.forEach((page, index) => {
            let tbody = page.querySelector("tbody")
            if (tbody && tbody.clientHeight == 0) {
                page.remove()
            }
        })
        // handlePageNumber()

    }

    const handleDraft = () => {

        const pages = document.querySelectorAll(".mhl")
        pages.forEach((page) => {
            let watermark = page.querySelector("#watermark")
            if (watermark) {
                watermark.textContent = "Draft";
                watermark.style.position = "absolute";
                watermark.style.top = "40%";
                watermark.style.left = "40%";
                watermark.style.transform = "translate(-50%, -50%) rotate(-45deg)";
                watermark.style.color = "rgba(0, 0, 0, 0.2)";
                watermark.style.fontSize = "150px !important";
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
        if (hasSplitSectionBeenCalled < 4) {
            splitSection2();
            setHasSplitSectionBeenCalled(value => value + 1);
        }
        if (hasSplitSectionBeenCalled == 3) {
            if (!status && !bytes && pendingList && pendingList.length > 0) {
                // handleDraft()
            }
            handlePageNumber()
        }
        return () => {

        }
    }, [hasSplitSectionBeenCalled]);

    return { splitSection2, removeDraft, handleDraft, handleImage }
}