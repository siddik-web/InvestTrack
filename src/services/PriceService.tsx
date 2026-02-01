export const PriceService = {
    async fetchLatestPrices(): Promise<Record<string, number>> {
        try {
            // Use the proxy configured in Vite
            const response = await fetch('/api/dse/latest_share_price_scroll_l.php');
            if (!response.ok) {
                throw new Error('Failed to fetch prices');
            }
            const htmlText = await response.text();

            // Parse HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlText, 'text/html');

            const prices: Record<string, number> = {};

            // The table usually has a class or structure we can target. 
            // Based on typical DSEBD structure, we look for table rows.
            // We'll iterate through all rows and try to find Symbol and LTP.
            const rows = doc.querySelectorAll('tr');

            rows.forEach(row => {
                const cells = row.querySelectorAll('td');
                // Expected structure: [Si, Trading Code, LTP, ... ] or similar
                // We need to be a bit robust. Usually Trading Code is index 1, LTP is index 2.
                // Let's check headers or just try to parse. 
                // DSE scroll page usually has: 
                // 0: Sl, 1: Trading Code, 2: LTP, 3: High, 4: Low...

                if (cells.length > 2) {
                    const symbol = cells[1].textContent?.trim();
                    const ltpText = cells[2].textContent?.trim().replace(/,/g, ''); // Remove commas
                    const ltp = parseFloat(ltpText || '0');

                    if (symbol && !isNaN(ltp) && ltp > 0) {
                        // Sanitize symbol if needed (remove * or other markers)
                        const cleanSymbol = symbol.replace(/[^a-zA-Z0-9]/g, '');
                        if (cleanSymbol) {
                            prices[cleanSymbol] = ltp;
                        }
                    }
                }
            });

            return prices;
        } catch (error) {
            console.error('Error fetching stock prices:', error);
            throw error;
        }
    }
};
