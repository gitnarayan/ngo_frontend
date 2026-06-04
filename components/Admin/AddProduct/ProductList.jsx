"use client"

import { getDocumentName, getProductList } from '@/store/admin/admin-slice';
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Button } from "@/components/ui/button"


function ProductList() {
	const Dispatch = useDispatch();

	const [listData, setListData] = useState([]);
	const [searchText, setSearchText] = useState("");
	const [docFilter, setDocFilter] = useState("");

	const productData = useSelector((state) => state.adminSlice.productList)
	const documentData = useSelector((state) => state.adminSlice.documentName)
	console.log(productData);

	useEffect(() => {
		setListData(productData?.data?.data)
	}, [productData])

	useEffect(() => {
		Dispatch(getProductList());
		Dispatch(getDocumentName());
	}, [Dispatch])

	const documentOptions = useMemo(() => {
		// Prefer options from document master list; fallback to deriving from products
		const fromDocs = documentData?.data?.data?.map((d) => d?.name).filter(Boolean) || [];
		if (fromDocs.length > 0) return Array.from(new Set(fromDocs));
		const set = new Set();
		(listData || []).forEach((item) => {
			(item?.compulsoryDocument || []).forEach((doc) => set.add(doc));
			(item?.optionalDocument || []).forEach((doc) => set.add(doc));
		});
		return Array.from(set);
	}, [documentData, listData])

	const filteredList = useMemo(() => {
		return (listData || []).filter((item) => {
			const matchesName = !searchText?.trim() || item?.name?.toLowerCase()?.includes(searchText.toLowerCase());
			const allDocs = [...(item?.compulsoryDocument || []), ...(item?.optionalDocument || [])];
			const matchesDoc = !docFilter || allDocs.includes(docFilter);
			return matchesName && matchesDoc;
		});
	}, [listData, searchText, docFilter])

	return (
		<>
			<Card className='p-4'>
				<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
					<div className="w-full md:w-1/2">
						<Input
							placeholder="Search by name"
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
						/>
					</div>
					<div className="flex gap-2 w-full md:w-1/2 md:justify-end">
						<Select value={docFilter || undefined} onValueChange={(val) => setDocFilter(val === "__ALL__" ? "" : val)}>
							<SelectTrigger className="w-full md:w-64">
								<SelectValue placeholder="Filter by document" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="__ALL__">All documents</SelectItem>
								{documentOptions?.map((name) => (
									<SelectItem key={name} value={name}>{name}</SelectItem>
								))}
							</SelectContent>
						</Select>
						<Button variant="outline" onClick={() => { setSearchText(""); setDocFilter(""); }}>Reset</Button>
					</div>
				</div>
				<div className="grid gap-4 sm:grid-cols-2  md:grid-cols-3 xl:grid-cols-4">
					{filteredList?.map((item) => (
						<Card key={item.id} className="shadow-md rounded-2xl overflow-hidden">
							<CardHeader>
								<CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
								<p className="text-sm text-gray-500">
									{new Date(item.createdAt).toLocaleString()}
								</p>
							</CardHeader>
							<CardContent className="space-y-3">
								{item.description && (
									<p className="text-gray-700">{item.description}</p>
								)}

								<div>
									<p className="font-medium text-sm mb-1">Compulsory Documents:</p>
									<div className="flex flex-wrap gap-2">
										{item.compulsoryDocument.map((doc, i) => (
											<Badge key={i} variant="default">{doc}</Badge>
										))}
									</div>
								</div>

								<div>
									<p className="font-medium text-sm mb-1">Optional Documents:</p>
									<div className="flex flex-wrap gap-2">
										{item.optionalDocument.map((doc, i) => (
											<Badge key={i} variant="secondary">{doc}</Badge>
										))}
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</Card>
		</>
	)
}

export default ProductList