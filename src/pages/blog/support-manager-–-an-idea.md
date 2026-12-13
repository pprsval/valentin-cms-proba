---
layout: ../../layouts/Entry.astro
title: Support Manager – An Idea (AutoCAD Plant 3D Plugin)
date: 2026-12-03
category: Automation
description: "What I found particularly fascinating was that when we started
  developing something beyond LISP routines—the Support Manager—we worked
  together like research partners. "
cover: ../../uploads/g105.svg
seo:
  title: Support Manager for AutoCAD Plant 3D | Valentin Peres
  description: How a custom AutoCAD Plant 3D tool organizes pipe supports and
    automates weight calculations, bills of materials, and 2D assembly drawings.
---
I started using AI to create simple [LISP routines](https://help.autodesk.com/view/OARX/2022/ENU/?guid=GUID-49AAEA0E-C422-48C4-87F0-52FCA491BF2C), and I must admit that I was genuinely surprised when I discovered the power of this technology. Without any programming background, I simply explained what kind of tool I needed—for example, a small LISP routine that draws circles according to predefined rules, or a Find and Replace tool for layer names. It created these and several other similar tools at my request. I later learned that this approach is called [vibe coding](https://www.ibm.com/think/topics/vibe-coding?_bhlid=a760061f2f512da8dfb21e632fb59673e2be1c6f&utm).

What I found particularly fascinating was that when we started developing something beyond LISP routines—the Support Manager—we worked together like research partners. I knew what I wanted, the AI explored the available possibilities and wrote the code, while I copied, pasted, built, loaded it using [NETLOAD](https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas/documentation/ACD/2014/ENU/files/GUID-D954BCC1-C4F0-488B-8F60-1D02D68940E0-htm.html), and tested it. Of course, the first thing I asked was for help setting up the necessary [development environment](https://www.ibm.com/think/topics/integrated-development-environment).

Few days went by without at least a small success that kept me motivated. Motivation is essential for such meticulous, research-intensive and sometimes tedious work.

We managed to make one entire workflow easier to follow and considerably simpler, while almost completely automating another. The idea behind Support Manager originated from the numerous repetitive manual tasks I performed while managing pipe support data and preparing 2D technical documentation.

![Support Manager - Plant 3D - Plugin ](../../uploads/001.png "Support Manager - Plant 3D - Plugin ")

Although [Plant 3D's Orthographic drawing tools](https://www.autodesk.com/learn/ondemand/tutorial/orthographic-plan-views-in-plant-3d) were close to the workflow I had in mind, it was not quite enough. What my colleagues and I needed was the following:

* Unique identification and organization of support assemblies.
* Simple and centralized management of support data.
* Automatic listing and retrieval of support assemblies.
* Automatic calculation of structural weight.
* Assignment of pipe clamps and other fastening components to support assemblies.
* Data validation and minimization of potential errors.
* Automatic generation of 2D drawing views, with a separate DWG file for each support assembly.
* Automatic generation of Bills of Materials (BOMs) and Pipe Holder tables.
* Automatic placement of item balloons and dimensions.
* Automatic preparation of drawing sheets and title blocks.
* Data export to Excel.

![Support Manager - 2D Views Export Settings](../../uploads/002.png "Support Manager - 2D Views Export Settings")

Brick by brick, this application took shape—a seemingly simple multi-tool developed to meet our own practical needs.
