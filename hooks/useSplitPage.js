import { useEffect, useState } from "react";



export default function useSplitPage({templateId}) {

    const splitFunction = () => {
        const pages = document.querySelectorAll(`.page${templateId}`);
        pages.forEach((page, index) => {
            const pageHeight = page.clientHeight;
            if (pageHeight > 1123) {  
                const sections = Math.ceil(page?.clientHeight / 500);
                const pageContent = page.querySelector(".content");
                const contents = pageContent ?  Array?.from(pageContent.children) : []
                const itemsPerPage = [];
                let currentPage = [];
                let currentPageHeight = 0;
                contents.forEach((item) => {
                    const itemHeight = item?.clientHeight || 0;
                    if (currentPageHeight + itemHeight <= 500) {
                        currentPage.push(item);
                        currentPageHeight += itemHeight;
                    } else {
                        itemsPerPage.push(currentPage);
                        currentPage = [item];
                        currentPageHeight = itemHeight;
                    }
                });
                if (currentPage.length > 0) {
                    itemsPerPage.push(currentPage);
                }
                for (let i = 0; i < sections; i++) {
                    const section = document.createElement("div");
                    const topContent = document.createElement("div");
                    section.appendChild(topContent)
                    topContent.appendChild(document.getElementById("header-text").cloneNode(true))
                    const content = document.createElement("div");
                    content.className = "d-flex gap-2"
                    section.appendChild(content)
                    const firstsection = document.createElement("div");
                    firstsection.className = "col-3"
                    const secondSection = document.createElement("div");
                    secondSection.className = "col content"
                    content.appendChild(firstsection)
                    content.appendChild(secondSection)
                    section.id = `page${index}${i}`;
                    section.style.height = `297mm`;
                    section.style.padding = "16px 24px"
                    section.style.width = `210mm`;
                    // section.style.backgroundImage = `url(${imagePath})`
                    if (i === 0) { page.parentNode.insertBefore(section, page.nextSibling) }
                    else {
                        document.getElementById(`page${index}${i - 1}`).parentNode.insertBefore(section, document.getElementById(`page${index}${i - 1}`).nextSibling)
                    }
                    section.className = "position-relative page d-flex flex-column justify-content-between bg-white page-break "
                    itemsPerPage[i].forEach((row, index) => {
                        secondSection.appendChild(row);
                    });
                // .appendChild(document.getElementById("footer").cloneNode(true))

                }
                page.remove()
                page.classList.remove("page")
                page.classList.remove("page-break")
            }
        });
    }

    const [hasSplitSectionBeenCalled, setHasSplitSectionBeenCalled] = useState(0);
    useEffect(() => {
        if (hasSplitSectionBeenCalled < 7) {
            splitFunction();
            setHasSplitSectionBeenCalled(value => value + 1);
        }
        return () => {

        }
    }, [hasSplitSectionBeenCalled,templateId]);


    return {}
}
