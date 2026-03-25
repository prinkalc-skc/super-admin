import { prisma } from "../../../lib/prisma";
import bcrypt from "bcrypt";

// UPDATE
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const body = await req.json();

  if (body.password) {
    body.password = await bcrypt.hash(body.password, 10);
  }

  const updated = await prisma.admin.update({
    where: { id },
    data: body,
  });

  return Response.json({ status: true, data: updated });
}

// DELETE
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);

  await prisma.admin.delete({
    where: { id },
  });

  return Response.json({
    status: true,
    message: "Deleted",
  });
}