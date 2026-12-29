import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import DataTable from "./DataTable";

/** A hook per header cell made any change in the number of columns crash the mounted table. */
const data = [{ id: "1", name: "Ada", client: "Acme" }];
const name = { key: "name", header: "Name" };
const client = { key: "client", header: "Client" };

describe("DataTable with changing columns", () => {
  beforeAll(() => {
    // jsdom has no matchMedia, which useIsMobile reads.
    window.matchMedia = ((media: string) => ({
      matches: false,
      media,
      addEventListener: () => {},
      removeEventListener: () => {},
    })) as unknown as typeof window.matchMedia;
  });

  it("survives a column being removed and added back", () => {
    const { rerender } = render(<DataTable data={data} columns={[name, client]} />);
    rerender(<DataTable data={data} columns={[name]} />);
    expect(screen.queryByText("Client")).toBeNull();
    rerender(<DataTable data={data} columns={[name, client]} />);
    expect(screen.getByText("Client")).toBeTruthy();
  });

  it("starts a resize from the header's own width", () => {
    const { container } = render(<DataTable data={data} columns={[name, client]} resizable />);
    const th = container.querySelector("th")!;
    Object.defineProperty(th, "offsetWidth", { value: 240 });
    fireEvent.mouseDown(th.querySelector(".cursor-col-resize")!, { clientX: 100 });
    fireEvent.mouseMove(document, { clientX: 130 });
    expect(th.style.width).toBe("270px");
    fireEvent.mouseUp(document);
  });
});
