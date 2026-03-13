import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'portfolio.json');

export async function GET() {
    try {
        const fileContents = fs.readFileSync(dataFilePath, 'utf8');
        const portfolio = JSON.parse(fileContents);
        return NextResponse.json(portfolio);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to read portfolio data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newProject = await request.json();
        const fileContents = fs.readFileSync(dataFilePath, 'utf8');
        const portfolio = JSON.parse(fileContents);

        // Generate simple ID if not provided
        if (!newProject.id) {
            newProject.id = 'p' + (Date.now()).toString();
        }

        portfolio.push(newProject);
        fs.writeFileSync(dataFilePath, JSON.stringify(portfolio, null, 2));

        return NextResponse.json(newProject, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save project' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const updatedProject = await request.json();
        const fileContents = fs.readFileSync(dataFilePath, 'utf8');
        let portfolio = JSON.parse(fileContents);

        portfolio = portfolio.map((p: any) => p.id === updatedProject.id ? updatedProject : p);

        fs.writeFileSync(dataFilePath, JSON.stringify(portfolio, null, 2));
        return NextResponse.json(updatedProject);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        const fileContents = fs.readFileSync(dataFilePath, 'utf8');
        let portfolio = JSON.parse(fileContents);

        portfolio = portfolio.filter((p: any) => p.id !== id);

        fs.writeFileSync(dataFilePath, JSON.stringify(portfolio, null, 2));
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
    }
}
