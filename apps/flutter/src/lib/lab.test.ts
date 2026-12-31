import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { dartPadProject, demos, isPlace, starts } from './lab'

const root = path.resolve(import.meta.dirname, '../../../..')
const topicsDir = path.join(root, 'demos/flutter/playground/lib/src/topics')
const topics = readdirSync(topicsDir)
  .map((file) => readFileSync(path.join(topicsDir, file), 'utf8'))
  .join('\n')
  .split(/\bfinal \w+Topic = Topic\(/)
  .slice(1)

describe('the lab', () => {
  it.each(demos.map((d) => [d.slug]))('%s has a Flutter project and a poster', (slug) => {
    expect(existsSync(path.join(root, 'demos/flutter', slug, 'pubspec.yaml'))).toBe(true)
    expect(existsSync(path.join(root, 'apps/flutter/public/posters', `${slug}.webp`))).toBe(true)
  })

  it.each(starts.map((s) => [s.place]))('%s is a topic with those options', (place) => {
    const url = new URL(place, 'https://lab.example/')
    const topic = topics.find((t) => t.includes(`id: '${url.pathname.slice(1)}',`))
    expect(topic).toBeDefined()
    for (const id of url.searchParams.keys())
      expect(topic).toMatch(new RegExp(`(Choice|Range|Toggle|Swatch)\\(\\s*'${id}'`))
    expect(isPlace(place)).toBe(true)
  })

  it('opens Riverpod code with the version the playground uses', () => {
    const lock = readFileSync(path.join(root, 'demos/flutter/playground/pubspec.lock'), 'utf8')
    const version = /\n {2}flutter_riverpod:[^]*?version: "([^"]+)"/.exec(lock)?.[1]
    const project = dartPadProject("import 'package:flutter_riverpod/flutter_riverpod.dart';")
    expect(new URLSearchParams(project).get('version')).toBe(version)
    expect(dartPadProject("import 'package:flutter/material.dart';")).toBe('')
  })

  it('leaves other anchors alone', () => {
    expect(isPlace('')).toBe(false)
    expect(isPlace('main')).toBe(false)
    expect(isPlace('/projects')).toBe(false)
  })
})
