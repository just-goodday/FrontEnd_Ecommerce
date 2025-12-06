export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                primary: "var(--primary)",
                "primary-foreground": "var(--primary-foreground)",

                accent: "var(--accent)",
                "accent-foreground": "var(--accent-foreground)",

                background: "var(--background)",
                foreground: "var(--foreground)",

                card: "var(--card)",
                "card-foreground": "var(--card-foreground)",

                muted: "var(--muted)",
                "muted-foreground": "var(--muted-foreground)",

                border: "var(--border)",
                input: "var(--input)",
                ring: "var(--ring)",

                success: "var(--success)",
                warning: "var(--warning)",
                danger: "var(--danger)",
            },

            borderRadius: {
                lg: "var(--radius)",
            },
        },
    },
    plugins: [],
};
