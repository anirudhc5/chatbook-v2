import { Link } from "react-router";

export default function HomePage() {
    return (
        <div className="page">
            <h1 className="text-7xl  pt-[100px] p-[15px]">
                Announcing <span className="font-bold">Chatbook 2.0</span>
            </h1>
            <p className="text-3xl p-[5px]">
                Your go-to textbook RAG tool. Rebooted.<br></br>
            </p>
            <p className="text-3xl pt-[120px]">
                Inspired by{" "}
                <Link
                    to="https://github.com/anirudhc5/rag-chatbot-project-2024-25"
                    className="underline text-sky-600"
                >
                    a high school research project
                </Link>
                .
            </p>
            <p className="text-3xl">
                Reimagined for <span className="font-bold">you</span>.
                <br />
                <span className="font-bold">Coming soon.</span>
            </p>
        </div>
    );
}
