'use client'

import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from '@/components/ui/select';

const FIELD_TYPES = [
	{ label: 'Short Text', value: 'text' },
	{ label: 'Paragraph', value: 'textarea' },
	{ label: 'Checkboxes', value: 'checkbox' },
	{ label: 'Date', value: 'date' },
	{ label: 'Email', value: 'email' },
	{ label: 'File', value: 'file' },
	{ label: 'Image', value: 'image' },
	{ label: 'Radio', value: 'radio' },
	{ label: 'Dropdown', value: 'dropdown' },
];

export default function CreateForm() {
	const [ fields, setFields ] = useState([]);
	const [ formTitle, setFormTitle ] = useState('');
	const [ shareUrl, setShareUrl ] = useState('');
	const [ exportedJson, setExportedJson ] = useState(null);
	const [ showPreview, setShowPreview ] = useState(false);

	// For preview: store values for each field
	const [ previewValues, setPreviewValues ] = useState({});

	const addField = () => {
		setFields([
			...fields,
			{ id: uuidv4(), label: '', type: 'text', required: false, options: [ '' ] },
		]);
	};

	const updateField = (id, key, value) => {
		setFields(fields.map(f => (f.id === id ? { ...f, [ key ]: value } : f)));
	};

	const updateOptions = (id, options) => {
		setFields(fields.map(f => (f.id === id ? { ...f, options } : f)));
	};

	const removeField = (id) => {
		setFields(fields.filter(f => f.id !== id));
	};

	// When type changes, initialize options for checkbox, radio, dropdown
	const handleTypeChange = (id, newType) => {
		setFields(fields.map(f => {
			if (f.id !== id) return f;
			if ([ "checkbox", "radio", "dropdown" ].includes(newType)) {
				return { ...f, type: newType, options: f.options && f.options.length ? f.options : [ "" ] };
			} else {
				// Remove options for other types
				const { options, ...rest } = f;
				return { ...rest, type: newType };
			}
		}));
	};

	const saveForm = () => {
		if (!formTitle || fields.length === 0) {
			alert('Please provide a form title and at least one field.');
			return;
		}
		const formId = uuidv4();
		const formData = { id: formId, title: formTitle, fields };
		localStorage.setItem(`dynamic_form_${formId}`, JSON.stringify(formData));
		setShareUrl(`${window.location.origin}/feedback/${formId}`);
		setExportedJson(formData);
		setShowPreview(true);
		console.log('Form JSON:', JSON.stringify(formData, null, 2));
	};

	// Preview handlers
	const handlePreviewChange = (field, value) => {
		setPreviewValues(prev => ({ ...prev, [ field.id ]: value }));
	};
	const handlePreviewCheckboxChange = (field, option) => {
		setPreviewValues(prev => {
			const arr = Array.isArray(prev[ field.id ]) ? prev[ field.id ] : [];
			if (arr.includes(option)) {
				return { ...prev, [ field.id ]: arr.filter(o => o !== option) };
			} else {
				return { ...prev, [ field.id ]: [ ...arr, option ] };
			}
		});
	};

	// Render a preview of the created form
	const renderPreview = () => (
		<div className="mt-8 p-6 bg-gray-50 rounded border">
			<h3 className="text-xl font-semibold mb-4">Form Preview: {exportedJson?.title}</h3>
			<form className="space-y-4">
				{exportedJson?.fields.map((field, idx) => {
					switch (field.type) {
						case 'text':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Input
										type="text"
										required={field.required}
										value={previewValues[ field.id ] || ''}
										onChange={e => handlePreviewChange(field, e.target.value)}
									/>
								</div>
							);
						case 'textarea':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Textarea
										required={field.required}
										value={previewValues[ field.id ] || ''}
										onChange={e => handlePreviewChange(field, e.target.value)}
									/>
								</div>
							);
						case 'checkbox':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<div className="flex flex-col gap-2">
										{(field.options || []).map((opt, i) => (
											<label key={i} className="flex items-center gap-2">
												<Checkbox
													checked={Array.isArray(previewValues[ field.id ]) ? previewValues[ field.id ].includes(opt) : false}
													onCheckedChange={() => handlePreviewCheckboxChange(field, opt)}
												/>
												{opt}
											</label>
										))}
									</div>
								</div>
							);
						case 'date':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Input
										type="date"
										required={field.required}
										value={previewValues[ field.id ] || ''}
										onChange={e => handlePreviewChange(field, e.target.value)}
									/>
								</div>
							);
						case 'email':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Input
										type="email"
										required={field.required}
										value={previewValues[ field.id ] || ''}
										onChange={e => handlePreviewChange(field, e.target.value)}
									/>
								</div>
							);
						case 'file':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Input
										type="file"
										required={field.required}
										onChange={e => handlePreviewChange(field, e.target.files?.[ 0 ] || null)}
									/>
								</div>
							);
						case 'image':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Input
										type="file"
										accept="image/*"
										required={field.required}
										onChange={e => handlePreviewChange(field, e.target.files?.[ 0 ] || null)}
									/>
								</div>
							);
						case 'radio':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<div className="flex flex-col gap-2">
										{(field.options || []).map((opt, i) => (
											<label key={i} className="flex items-center gap-2">
												<Input
													type="radio"
													name={field.id}
													value={opt}
													checked={previewValues[ field.id ] === opt}
													onChange={() => handlePreviewChange(field, opt)}
													required={field.required}
												/>
												{opt}
											</label>
										))}
									</div>
								</div>
							);
						case 'dropdown':
							return (
								<div key={field.id}>
									<label className="block mb-1">{field.label}{field.required && ' *'}</label>
									<Select
										value={previewValues[ field.id ] || ''}
										onValueChange={val => handlePreviewChange(field, val)}
									>
										<SelectTrigger>
											<SelectValue placeholder="Select..." />
										</SelectTrigger>
										<SelectContent>
											{(field.options || []).map((opt, i) => (
												<SelectItem key={i} value={opt}>{opt}</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
							);
						default:
							return null;
					}
				})}
			</form>
		</div>
	);

	return (
		<div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
			<h2 className="text-2xl font-bold mb-4">Create Dynamic Feedback Form</h2>
			<Input
				className="mb-4"
				placeholder="Form Title"
				value={formTitle}
				onChange={e => setFormTitle(e.target.value)}
			/>
			<div className="space-y-4 mb-4">
				{fields.map((field, idx) => (
					<div key={field.id} className="flex flex-col gap-2 border p-2 rounded mb-2">
						<div className="flex items-center gap-2">
							<Input
								className="flex-1"
								placeholder={`Question ${idx + 1}`}
								value={field.label}
								onChange={e => updateField(field.id, 'label', e.target.value)}
							/>
							<select
								className="border p-2 rounded"
								value={field.type}
								onChange={e => handleTypeChange(field.id, e.target.value)}
							>
								{FIELD_TYPES.map(opt => (
									<option key={opt.value} value={opt.value}>{opt.label}</option>
								))}
							</select>
							<label className="flex items-center gap-1">
								<Checkbox
									checked={field.required}
									onCheckedChange={checked => updateField(field.id, 'required', !!checked)}
								/>
								Required
							</label>
							<Button
								variant="destructive"
								size="sm"
								onClick={() => removeField(field.id)}
								type="button"
							>
								Remove
							</Button>
						</div>
						{/* Options for checkbox/radio/dropdown */}
						{(field.type === 'checkbox' || field.type === 'radio' || field.type === 'dropdown') && (
							<div className="flex flex-col gap-1 ml-4">
								<label className="font-medium">Options:</label>
								{(field.options || []).map((opt, i) => (
									<div key={i} className="flex items-center gap-2 mb-1">
										<Input
											className="flex-1"
											placeholder={`Option ${i + 1}`}
											value={opt}
											onChange={e => {
												const newOpts = [ ...field.options ];
												newOpts[ i ] = e.target.value;
												updateOptions(field.id, newOpts);
											}}
										/>
										<Button
											variant="destructive"
											size="sm"
											onClick={() => {
												const newOpts = field.options.filter((_, idx) => idx !== i);
												updateOptions(field.id, newOpts);
											}}
											type="button"
										>
											Remove
										</Button>
									</div>
								))}
								<Button
									variant="secondary"
									size="sm"
									onClick={e => {
										e.preventDefault();
										updateOptions(field.id, [ ...(field.options || []), '' ]);
									}}
									type="button"
								>
									Add Option
								</Button>
							</div>
						)}
					</div>
				))}
			</div>
			<Button
				className="mr-2"
				onClick={addField}
				type="button"
			>
				Add Question
			</Button>
			<Button
				variant="success"
				onClick={saveForm}
				type="button"
			>
				Save & Generate Link
			</Button>
			{shareUrl && (
				<div className="mt-6 p-4 bg-gray-100 rounded">
					<div className="mb-2 font-semibold">Share this link:</div>
					<Input
						className="mb-2"
						value={shareUrl}
						readOnly
						onFocus={e => e.target.select()}
					/>
					<Button
						className="mr-2"
						onClick={() => { navigator.clipboard.writeText(shareUrl) }}
						type="button"
					>
						Copy Link
					</Button>
				</div>
			)}
			{showPreview && exportedJson && renderPreview()}
		</div>
	);
}