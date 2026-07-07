"use client";

import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchHistory } from "@/lib/features/historySlice";
import DashboardStats from "@/components/DashboardStats";
import { motion } from "framer-motion";
import Link from "next/link";
import {
	ChartPie,
	Microscope,
	Fullscreen,
	ArrowRight,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";

export default function DashboardPage() {
	const dispatch = useAppDispatch();
	const { scans, loading } = useAppSelector((state) => state.history);

	useEffect(() => {
		dispatch(fetchHistory());
	}, [dispatch]);

	const scanTypes = [
		{
			name: "Mammogram Analysis",
			description: "AI-powered detection on mammogram scans",
			href: "/mammogram",
			icon: Fullscreen,
			color: "from-pink-500 to-rose-400",
		},
		{
			name: "Ultrasound Analysis",
			description: "Tumor segmentation on ultrasound images",
			href: "/ultrasound",
			icon: Microscope,
			color: "from-blue-500 to-cyan-400",
		},
	];

	return (
		<div className="max-w-7xl mx-auto space-y-8 pb-20 md:ml-72 pt-10">
			{/* Header */}
			<header className="space-y-4">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}>
					<h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
						EarlyVision Dashboard
					</h1>
					<p className="text-slate-500 dark:text-slate-400 mt-2">
						AI-powered breast cancer detection system
					</p>
				</motion.div>
			</header>

			{/* Quick Access Cards */}
			<section className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{scanTypes.map((type, index) => {
					const Icon = type.icon;
					return (
						<Link key={type.name} href={type.href}>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}>
								<GlassCard className="p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer h-full">
									<div className="flex items-center justify-between mb-4">
										<div className={`p-4 rounded-2xl bg-gradient-to-br ${type.color} text-white`}>
											<Icon className="w-8 h-8" />
										</div>
										<ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
									</div>
									<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
										{type.name}
									</h3>
									<p className="text-slate-600 dark:text-slate-400">
										{type.description}
									</p>
								</GlassCard>
							</motion.div>
						</Link>
					);
				})}
			</section>

			{/* Dashboard Stats */}
			{!loading && scans.length > 0 && (
				<section>
					<motion.h2
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
						Your Scan Analytics
					</motion.h2>
					<DashboardStats scans={scans} />
				</section>
			)}

			{!loading && scans.length === 0 && (
				<section>
					<GlassCard className="p-12 text-center">
						<motion.div
							initial={{ scale: 0.5 }}
							animate={{ scale: 1 }}
							className="mb-6">
							<ChartPie className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" />
						</motion.div>
						<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
							No scans yet
						</h3>
						<p className="text-slate-600 dark:text-slate-400 mb-6">
							Start by uploading a mammogram or ultrasound scan to
							begin your analysis
						</p>
						<Link
							href="/mammogram"
							className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
							Upload First Scan
						</Link>
					</GlassCard>
				</section>
			)}
		</div>
	);
