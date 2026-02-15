async function awaitOneSecond() {
    return new Promise((resolve) => setTimeout(resolve, 1000));
}

async function getStores() {
    await awaitOneSecond();
    return [
        {
            id: 1,
            name: "Store 1",
            address: "123 Main St, Anytown, USA",
        },
        {
            id: 2,
            name: "Store 2",
            address: "456 Main St, Anytown, USA",
        },
    ];
}

export { getStores };
