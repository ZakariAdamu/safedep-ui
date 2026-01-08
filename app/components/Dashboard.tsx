import React from "react";
import { DetailsCard } from "./DetailsCard";

const Dashboard = () => {
	return (
		<div className="flex flex-col px-4 py-6 gap-4 border-(--dashboard-border) bg-[#F8FAFC] rounded-lg">
			<h2 className="text-2xl font-bold">Dashboard</h2>
			<div className="flex flex-col">
				<ul>
					<li className="text-(--text-slate-500)">
						Analysed at{" "}
						<span className="text-(--text-black)">24 Oct 2025, 10:06</span>
					</li>
					<li className="text-(--text-slate-500)">
						Analysed at{" "}
						<span className="text-(--text-black)">24 Oct 2025, 10:06</span>
					</li>
					<li className="text-(--text-slate-500)">
						Analysed at{" "}
						<span className="text-(--text-black)">24 Oct 2025, 10:06</span>
					</li>
					<li className="text-(--text-slate-500)">
						Analysed at{" "}
						<span className="text-(--text-black)">24 Oct 2025, 10:06</span>
					</li>
				</ul>
			</div>
			<div className="flex items-center gap-3">
				<DetailsCard />
				<DetailsCard />
				<DetailsCard />
				<DetailsCard />
				<DetailsCard />
			</div>
		</div>
	);
};

export default Dashboard;
