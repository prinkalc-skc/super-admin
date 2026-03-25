const formatHostelName = (name: string) => {
    return name
        .toLowerCase()
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9_]/g, "");
};

const getTimestamp = () => {
    const now = new Date();

    const date = now.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
    const time = now.toTimeString().slice(0, 5).replace(":", "");  // HHMM

    return `${date}_${time}`;
};


export default {
    formatHostelName,
    getTimestamp
}